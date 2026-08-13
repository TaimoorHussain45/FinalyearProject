import Payment from "../models/Payment.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Stripe from "stripe";
import config from "../config/environment.js";

// Initialize Stripe lazily to ensure env vars are loaded
let stripeInstance = null;

const getStripe = () => {
  if (!stripeInstance) {
    const secretKey = config.STRIPE_SECRET_KEY;
    if (!secretKey) {
      throw new Error(
        "STRIPE_SECRET_KEY is not defined in environment variables"
      );
    }
    if (secretKey.startsWith("sk_live_")) {
      throw new Error(
        "STRIPE_SECRET_KEY is a live key — use sk_test_ keys for development"
      );
    }
    stripeInstance = new Stripe(secretKey, {
      apiVersion: "2023-08-16", // Specify API version for stability
    });
  }
  return stripeInstance;
};

// Create payment intent
export const createPaymentIntent = async (req, res) => {
  try {
    const {
      orderId,
      amount,
      currency = "USD",
      paymentMethod,
      billingAddress,
      shippingAddress,
      items,
    } = req.body;

    const userId = req.user.id;

    // Validate required fields
    if (!orderId || !amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: orderId, amount, or paymentMethod",
      });
    }

    // Verify order exists and belongs to user
    const order = await Order.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (order.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this order",
      });
    }

    // Create payment record
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const paymentNumber = `PAY-${timestamp}-${randomSuffix}`;
    
    const payment = new Payment({
      paymentNumber,
      order: orderId,
      user: userId,
      amount,
      currency,
      paymentMethod,
      gateway: paymentMethod === "cash_on_delivery" ? "cod" : "stripe",
      billingAddress,
      shippingAddress,
      items,
      subtotal: order.subtotal,
      tax: order.tax || 0,
      shipping: order.deliveryFee || 0,
      discount: order.discount || 0,
      total: amount,
      promoCode: order.promoCode,
      status: "pending",
    });

    try {
      await payment.save();
    } catch (saveError) {
      console.error('Payment save error:', saveError);
      console.error('Payment data:', payment);
      return res.status(500).json({
        success: false,
        message: 'Failed to create payment record',
        error: saveError.message
      });
    }

    let paymentIntent = null;

    // Handle different payment methods
    switch (paymentMethod) {
      case "stripe":
        try {
          const stripe = getStripe();
          paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Stripe expects amount in cents
            currency,
            metadata: {
              integration_check: "accept_a_payment",
              orderId: orderId,
              userId: userId,
              paymentId: payment._id.toString(),
            },
            receipt_email: shippingAddress?.email || req.user.email,
            automatic_payment_methods: {
              enabled: true,
            },
          });
        } catch (stripeError) {
          console.error("Stripe payment intent creation failed:", stripeError);
          payment.status = "failed";
          payment.failureReason = stripeError.message;
          await payment.save();

          return res.status(500).json({
            success: false,
            message: "Payment processing failed",
            error: stripeError.message,
          });
        }
        break;

      case "cash_on_delivery":
        payment.status = "pending";
        await payment.save();
        // Don't return here, let it continue to add transaction
        break;

      default:
        return res.status(400).json({
          success: false,
          message: "Unsupported payment method",
          supportedMethods: ["stripe", "cash_on_delivery"],
        });
    }

    // Add transaction record only if paymentIntent exists
    if (paymentIntent) {
      await payment.addTransaction({
        transactionId: paymentIntent.id,
        externalTransactionId: paymentIntent.id,
        amount,
        currency,
        status: "pending",
        paymentMethod,
        gateway: payment.gateway,
        gatewayResponse: paymentIntent,
      });
    } else {
      // For cash on delivery, add a transaction without external transaction ID
      await payment.addTransaction({
        amount,
        currency,
        status: "pending",
        paymentMethod,
        gateway: payment.gateway,
        gatewayResponse: { method: "cash_on_delivery" },
      });
    }

    res.json({
      success: true,
      payment: payment,
      clientSecret: paymentIntent?.client_secret,
      paymentIntentId: paymentIntent?.id,
      message: paymentMethod === "cash_on_delivery" ? "Payment will be collected on delivery" : "Payment intent created successfully",
    });
  } catch (error) {
    console.error("Create payment intent error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

// Confirm payment
export const confirmPayment = async (req, res) => {
  try {
    const { paymentId, paymentIntentId, paymentMethod } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!paymentId || !paymentIntentId || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: paymentId, paymentIntentId, or paymentMethod",
      });
    }

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res
        .status(404)
        .json({ success: false, message: "Payment not found" });
    }

    if (payment.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this payment",
      });
    }

    let paymentResult = null;

    switch (paymentMethod) {
      case "stripe":
        try {
          const stripe = getStripe();
          const stripePaymentIntent =
            await stripe.paymentIntents.retrieve(paymentIntentId);

          if (stripePaymentIntent.status === "succeeded") {
            paymentResult = {
              success: true,
              gatewayResponse: stripePaymentIntent,
            };
          } else {
            paymentResult = {
              success: false,
              gatewayResponse: stripePaymentIntent,
              message: `Payment status: ${stripePaymentIntent.status}`,
            };
          }
        } catch (stripeError) {
          console.error("Stripe payment confirmation failed:", stripeError);
          paymentResult = {
            success: false,
            message: "Failed to confirm payment with Stripe",
            error: stripeError.message,
          };
        }
        break;

      case "cash_on_delivery":
        payment.status = "pending";
        await payment.save();
        return res.json({
          success: true,
          payment: payment,
          message: "Payment will be collected on delivery",
        });

      default:
        return res.status(400).json({
          success: false,
          message: "Unsupported payment method",
        });
    }

    if (paymentResult.success) {
      // Update payment status
      payment.status = "completed";
      payment.processedAt = new Date();
      payment.completedAt = new Date();
      payment.gatewayResponse = paymentResult.gatewayResponse;

      // Update transaction
      const transaction = payment.transactions.find(
        (t) => t.transactionId === paymentIntentId
      );
      if (transaction) {
        transaction.status = "completed";
        transaction.processedAt = new Date();
        transaction.gatewayResponse = paymentResult.gatewayResponse;
      }

      await payment.save();

      // Update order status
      const order = await Order.findById(payment.order);
      if (order) {
        order.status = "paid";
        order.paymentInfo = {
          method: paymentMethod,
          status: "completed",
          transactionId: paymentIntentId,
          amount: payment.amount,
          currency: payment.currency,
        };
        await order.save();
      }

      res.json({
        success: true,
        payment: payment,
        message: "Payment completed successfully",
      });
    } else {
      // Handle failed payment
      payment.status = "failed";
      payment.failureReason =
        paymentResult.message ||
        paymentResult.gatewayResponse?.last_payment_error?.message ||
        "Payment confirmation failed";
      payment.gatewayResponse = paymentResult.gatewayResponse;

      const transaction = payment.transactions.find(
        (t) => t.transactionId === paymentIntentId
      );
      if (transaction) {
        transaction.status = "failed";
        transaction.failureReason = payment.failureReason;
      }

      await payment.save();

      res.status(400).json({
        success: false,
        message: paymentResult.message || "Payment confirmation failed",
        details: paymentResult.gatewayResponse,
      });
    }
  } catch (error) {
    console.error("Confirm payment error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// [Previous getUserPayments, getPaymentById, processRefund, cancelPayment methods remain the same...]

// Get user payments
export const getUserPayments = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, paymentMethod } = req.query;
    const userId = req.user.id;

    // Build query
    const query = { user: userId };
    if (status) query.status = status;
    if (paymentMethod) query.paymentMethod = paymentMethod;

    // Pagination
    const skip = (page - 1) * limit;
    const limitNumber = parseInt(limit) > 50 ? 50 : parseInt(limit); // Prevent excessive limit

    const payments = await Payment.find(query)
      .populate("order", "orderNumber total status createdAt")
      .populate("items.product", "title images price")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    const total = await Payment.countDocuments(query);

    res.json({
      success: true,
      payments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limitNumber),
        totalPayments: total,
        limit: limitNumber,
      },
    });
  } catch (error) {
    console.error("Get user payments error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payments",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Get payment by ID
export const getPaymentById = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user.id;

    if (!paymentId) {
      return res
        .status(400)
        .json({ success: false, message: "Payment ID is required" });
    }

    const payment = await Payment.findById(paymentId)
      .populate("order", "orderNumber total status createdAt")
      .populate("items.product", "title images price")
      .populate("user", "username email")
      .populate("refundedBy", "username email")
      .populate("cancelledBy", "username email");

    if (!payment) {
      return res
        .status(404)
        .json({ success: false, message: "Payment not found" });
    }

    // Check authorization
    if (payment.user._id.toString() !== userId && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this payment",
      });
    }

    res.json({ success: true, payment });
  } catch (error) {
    console.error("Get payment by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payment",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Process refund
export const processRefund = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { amount, reason } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid refund amount is required",
      });
    }

    if (!reason || reason.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Refund reason must be at least 10 characters",
      });
    }

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res
        .status(404)
        .json({ success: false, message: "Payment not found" });
    }

    if (!payment.isRefundable) {
      return res.status(400).json({
        success: false,
        message: "This payment is not eligible for refund",
      });
    }

    if (amount > payment.refundableAmount) {
      return res.status(400).json({
        success: false,
        message: `Refund amount exceeds maximum refundable amount of ${payment.refundableAmount}`,
      });
    }

    let refundResult = null;

    // Process refund through payment gateway
    switch (payment.paymentMethod) {
      case "stripe":
        try {
          const stripe = getStripe();
          const stripeRefund = await stripe.refunds.create({
            payment_intent: payment.transactions[0].transactionId,
            amount: Math.round(amount * 100),
            reason: reason,
            metadata: {
              refundRequestedBy: userId,
              originalPaymentId: paymentId,
            },
          });

          refundResult = {
            success: true,
            gatewayResponse: stripeRefund,
            refundId: stripeRefund.id,
          };
        } catch (stripeError) {
          console.error("Stripe refund failed:", stripeError);
          refundResult = {
            success: false,
            message: "Failed to process refund with Stripe",
            error: stripeError.message,
          };
        }
        break;

      case "cash_on_delivery":
        // For cash on delivery, we just record the refund internally
        refundResult = {
          success: true,
          message: "COD refund processed internally",
        };
        break;

      default:
        return res.status(400).json({
          success: false,
          message: "Refund not supported for this payment method",
        });
    }

    if (refundResult.success) {
      // Process refund in our system
      payment.status = "refunded";
      payment.refundedAt = new Date();
      payment.refundedBy = userId;
      payment.refundReason = reason;
      payment.refundAmount = amount;
      payment.gatewayResponse = refundResult.gatewayResponse || refundResult;

      await payment.save();

      // Update order status if full refund
      const order = await Order.findById(payment.order);
      if (order && payment.refundAmount >= payment.total) {
        order.status = "refunded";
        await order.save();
      }

      res.json({
        success: true,
        payment: payment,
        refund: refundResult,
        message: "Refund processed successfully",
      });
    } else {
      res.status(400).json({
        success: false,
        message: refundResult.message || "Failed to process refund",
        error: refundResult.error,
      });
    }
  } catch (error) {
    console.error("Process refund error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Cancel payment
export const cancelPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { reason } = req.body;
    const userId = req.user.id;

    if (!reason || reason.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Cancellation reason must be at least 10 characters",
      });
    }

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res
        .status(404)
        .json({ success: false, message: "Payment not found" });
    }

    if (payment.status !== "pending" && payment.status !== "processing") {
      return res.status(400).json({
        success: false,
        message: "Only pending or processing payments can be cancelled",
        currentStatus: payment.status,
      });
    }

    // For Stripe payments, attempt to cancel the payment intent
    if (
      payment.paymentMethod === "stripe" &&
      payment.transactions?.[0]?.transactionId
    ) {
      try {
        const stripe = getStripe();
        await stripe.paymentIntents.cancel(
          payment.transactions[0].transactionId
        );
      } catch (stripeError) {
        console.error("Failed to cancel Stripe payment intent:", stripeError);
        // We'll still proceed with marking as cancelled in our system
      }
    }

    payment.status = "cancelled";
    payment.cancelledAt = new Date();
    payment.cancelledBy = userId;
    payment.cancelledReason = reason;

    await payment.save();

    res.json({
      success: true,
      payment: payment,
      message: "Payment cancelled successfully",
    });
  } catch (error) {
    console.error("Cancel payment error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// [Previous getPaymentStats, getPaymentAnalytics, getAllPayments methods remain the same...]

// Get payment statistics
export const getPaymentStats = async (req, res) => {
  try {
    const userId = req.user.role === "admin" ? null : req.user.id;
    const stats = await Payment.getPaymentStats(userId);

    res.json({
      success: true,
      stats: stats[0] || {},
    });
  } catch (error) {
    console.error("Get payment stats error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payment statistics",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Get payment analytics
export const getPaymentAnalytics = async (req, res) => {
  try {
    const { period = "30d" } = req.query;
    const userId = req.user.role === "admin" ? null : req.user.id;

    const validPeriods = ["7d", "30d", "90d", "1y", "all"];
    if (!validPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: "Invalid period",
        validPeriods,
      });
    }

    const analytics = await Payment.getPaymentAnalytics(period, userId);

    // Payment method distribution
    const methodDistribution = await Payment.aggregate([
      { $match: userId ? { user: mongoose.Types.ObjectId(userId) } : {} },
      {
        $group: {
          _id: "$paymentMethod",
          count: { $sum: 1 },
          totalAmount: { $sum: "$total" },
        },
      },
      { $sort: { totalAmount: -1 } },
    ]);

    res.json({
      success: true,
      analytics: {
        dailyData: analytics,
        methodDistribution,
        period,
      },
    });
  } catch (error) {
    console.error("Get payment analytics error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payment analytics",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Admin: Get all payments
export const getAllPayments = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      paymentMethod,
      search,
      startDate,
      endDate,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    // Build query
    const query = {};
    if (status) query.status = status;
    if (paymentMethod) query.paymentMethod = paymentMethod;

    // Date filtering
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    // Search functionality
    if (search) {
      query.$or = [
        { paymentNumber: { $regex: search, $options: "i" } },
        { "user.email": { $regex: search, $options: "i" } },
        { "billingAddress.firstName": { $regex: search, $options: "i" } },
        { "billingAddress.lastName": { $regex: search, $options: "i" } },
      ];
    }

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

    // Pagination
    const skip = (page - 1) * limit;
    const limitNumber = parseInt(limit) > 100 ? 100 : parseInt(limit); // Prevent excessive limit

    const payments = await Payment.find(query)
      .populate("order", "orderNumber total status")
      .populate("user", "username email")
      .populate("items.product", "title")
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNumber);

    const total = await Payment.countDocuments(query);

    res.json({
      success: true,
      payments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limitNumber),
        totalPayments: total,
        limit: limitNumber,
      },
    });
  } catch (error) {
    console.error("Get all payments error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payments",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Webhook handlers
export const handleStripeWebhook = async (req, res) => {
  try {
    const sig = req.headers["stripe-signature"];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!endpointSecret) {
      console.error("STRIPE_WEBHOOK_SECRET is not configured");
      return res
        .status(500)
        .json({ success: false, message: "Server configuration error" });
    }

    let event;
    const stripe = getStripe();

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded":
        await handlePaymentSuccess(event.data.object);
        break;

      case "payment_intent.payment_failed":
        await handlePaymentFailure(event.data.object);
        break;

      case "charge.refunded":
        await handleRefund(event.data.object);
        break;

      case "payment_intent.canceled":
        await handlePaymentCanceled(event.data.object);
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Helper functions for webhooks
const handlePaymentSuccess = async (paymentIntent) => {
  try {
    const payment = await Payment.findOne({
      "transactions.transactionId": paymentIntent.id,
    });

    if (payment) {
      payment.status = "completed";
      payment.processedAt = new Date();
      payment.completedAt = new Date();
      payment.gatewayResponse = paymentIntent;

      const transaction = payment.transactions.find(
        (t) => t.transactionId === paymentIntent.id
      );
      if (transaction) {
        transaction.status = "completed";
        transaction.processedAt = new Date();
        transaction.gatewayResponse = paymentIntent;
      }

      await payment.save();

      // Update order
      const order = await Order.findById(payment.order);
      if (order) {
        order.status = "paid";
        order.paymentInfo = {
          method: payment.paymentMethod,
          status: "completed",
          transactionId: paymentIntent.id,
          amount: payment.amount,
          currency: payment.currency,
        };
        await order.save();
      }
    }
  } catch (error) {
    console.error("Handle payment success error:", error);
  }
};

const handlePaymentFailure = async (paymentIntent) => {
  try {
    const payment = await Payment.findOne({
      "transactions.transactionId": paymentIntent.id,
    });

    if (payment) {
      payment.status = "failed";
      payment.failureReason =
        paymentIntent.last_payment_error?.message || "Payment failed";
      payment.gatewayResponse = paymentIntent;

      const transaction = payment.transactions.find(
        (t) => t.transactionId === paymentIntent.id
      );
      if (transaction) {
        transaction.status = "failed";
        transaction.failureReason = payment.failureReason;
      }

      await payment.save();
    }
  } catch (error) {
    console.error("Handle payment failure error:", error);
  }
};

const handleRefund = async (charge) => {
  try {
    const payment = await Payment.findOne({
      "transactions.transactionId": charge.payment_intent,
    });

    if (payment) {
      const refundAmount = charge.amount_refunded / 100; // Convert from cents
      await payment.processRefund(refundAmount, "Stripe refund", null);
    }
  } catch (error) {
    console.error("Handle refund error:", error);
  }
};

const handlePaymentCanceled = async (paymentIntent) => {
  try {
    const payment = await Payment.findOne({
      "transactions.transactionId": paymentIntent.id,
    });

    if (
      payment &&
      (payment.status === "pending" || payment.status === "processing")
    ) {
      payment.status = "cancelled";
      payment.cancelledAt = new Date();
      payment.cancelledReason = "Cancelled via Stripe webhook";
      payment.gatewayResponse = paymentIntent;

      await payment.save();

      // Optionally update order status if needed
      const order = await Order.findById(payment.order);
      if (order) {
        order.status = "cancelled";
        await order.save();
      }
    }
  } catch (error) {
    console.error("Handle payment canceled error:", error);
  }
};
