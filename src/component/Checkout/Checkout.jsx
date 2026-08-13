import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../Context/CartContext';
import { useAuth } from '../../Context/AuthContext';
import { orderService, paymentService } from '../../services/apiService';
import { withInFlightGuard } from '../../utils/inFlightGuard';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Elements, useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { STRIPE_PUBLISHABLE_KEY } from '../../constant/api';

const isTestPublishableKey = STRIPE_PUBLISHABLE_KEY.startsWith('pk_test_');
const isLivePublishableKey = STRIPE_PUBLISHABLE_KEY.startsWith('pk_live_');
const hasStripeKey = isTestPublishableKey;

const stripePromise = hasStripeKey ? loadStripe(STRIPE_PUBLISHABLE_KEY) : null;

const labelClass = "block text-sm font-medium mb-1 text-gray-900 dark:text-gray-100";
const inputClass = "w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
const inputDisabledClass = "w-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

const CheckoutFormContent = ({
  shippingInfo, 
  billingSameAsShipping, 
  billingInfo, 
  cartItems, 
  subtotal, 
  totalDiscount, 
  deliveryFee, 
  promoDiscount, 
  total, 
  appliedPromo, 
  handleShippingChange, 
  handleBillingChange, 
  setBillingSameAsShipping, 
  isProcessing,
  setIsProcessing,
  pakistanData,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const cancelPendingOrder = async (orderId, notes = 'Payment was not completed') => {
    if (!orderId) return;
    try {
      await orderService.cancelOrder(orderId, 'payment_failed', notes);
    } catch (cancelError) {
      console.error('Failed to cancel pending order after payment failure:', cancelError);
    }
  };

  const validateForm = () => {
    const errors = [];

    // Shipping validation
    if (!shippingInfo.firstName.trim()) errors.push('First name is required');
    if (!shippingInfo.lastName.trim()) errors.push('Last name is required');
    if (!shippingInfo.email.trim()) errors.push('Email is required');
    if (!shippingInfo.phone.trim()) errors.push('Phone is required');
    if (!shippingInfo.address.trim()) errors.push('Address is required');
    if (!shippingInfo.city.trim()) errors.push('City is required');
    if (!shippingInfo.province.trim()) errors.push('Province is required');
    if (!shippingInfo.postalCode.trim()) errors.push('Postal code is required');

    // Billing validation if different from shipping
    if (!billingSameAsShipping) {
      if (!billingInfo.address.trim()) errors.push('Billing address is required');
      if (!billingInfo.city.trim()) errors.push('Billing city is required');
      if (!billingInfo.province.trim()) errors.push('Billing province is required');
      if (!billingInfo.postalCode.trim()) errors.push('Billing postal code is required');
    }

    return errors;
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (isProcessing) return;

    const errors = validateForm();
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const allowDevPaymentBypass =
      import.meta.env.DEV && import.meta.env.VITE_ALLOW_DEV_PAYMENT === "true";

    if (STRIPE_PUBLISHABLE_KEY && isLivePublishableKey) {
      toast.error('Live Stripe keys are not allowed in this environment. Use pk_test_ keys.');
      return;
    }

    if (!hasStripeKey && !allowDevPaymentBypass) {
      toast.error('Stripe is not configured. Add VITE_STRIPE_PUBLISHABLE_KEY to your frontend .env file.');
      return;
    }

    if (hasStripeKey && (!stripe || !elements)) {
      toast.error('Payment system is not ready. Please try again.');
      return;
    }

    setIsProcessing(true);

    const { skipped } = await withInFlightGuard('checkout-submit', async () => {
    try {
      console.log('Starting order submission...');
      console.log('Cart items:', cartItems);
      console.log('Total:', total);

      // 1. Create order with pending payment status
      const orderData = {
        items: cartItems.map(item => ({
          product: item.product._id || item.product,
          quantity: item.quantity,
          price: item.product.price,
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize
        })),
        total: total,
        subtotal: subtotal,
        discount: totalDiscount + promoDiscount,
        deliveryFee: deliveryFee,
        promoCode: appliedPromo?.code,
        shippingAddress: {
          firstName: shippingInfo.firstName,
          lastName: shippingInfo.lastName,
          email: shippingInfo.email,
          phone: shippingInfo.phone,
          address: shippingInfo.address,
          city: shippingInfo.city,
          state: shippingInfo.province,
          postalCode: shippingInfo.postalCode,
          country: shippingInfo.country
        },
        billingAddress: billingSameAsShipping ? shippingInfo : billingInfo,
        paymentInfo: {
          method: 'stripe',
          status: 'pending',
          transactionId: '' // Will be filled after payment intent
        }
      };

      console.log('Creating order with data:', orderData);
      const orderRes = await orderService.createOrder(orderData);
      console.log('Order created:', orderRes);
      
      const orderId = orderRes.order._id;
      
      if (!hasStripeKey && allowDevPaymentBypass) {
        console.log('Development mode: Stripe not configured; skipping payment for testing');
        toast.success('Order placed successfully! (Payment skipped in development mode)');
        clearCart();
        navigate(`/order-confirmation/${orderId}`);
        return;
      }

      if (!hasStripeKey) {
        toast.error('Stripe is not configured. Add VITE_STRIPE_PUBLISHABLE_KEY to your frontend .env file.');
        setIsProcessing(false);
        return;
      }
      
      console.log('Proceeding with Stripe payment flow');

      // 2. Create payment intent on backend using the new orderId
      const paymentIntentData = {
        orderId: orderId,
        amount: total, 
        currency: 'USD', // Changed from PKR to USD to match backend expectation
        paymentMethod: 'stripe',
        billingAddress: billingSameAsShipping ? shippingInfo : billingInfo,
        shippingAddress: shippingInfo,
        items: cartItems.map(item => ({
          product: item.product._id || item.product,
          quantity: item.quantity,
          price: item.product.price,
          total: item.quantity * item.product.price
        })),
      };

      console.log('Creating payment intent with data:', paymentIntentData);
      let paymentIntentRes;
      try {
        paymentIntentRes = await paymentService.createPaymentIntent(paymentIntentData);
        console.log('Payment intent created:', paymentIntentRes);
      } catch (paymentError) {
        console.error('Payment intent creation failed:', paymentError);
        await cancelPendingOrder(orderId, 'Stripe payment setup failed');
        toast.error(
          paymentError.response?.data?.message ||
            paymentError.response?.data?.error ||
            'Payment setup failed. Your order was cancelled — please try again.'
        );
        return;
      }

      const clientSecret = paymentIntentRes.clientSecret;

      // 3. Confirm card payment
      console.log('Confirming card payment...');
      const paymentResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: shippingInfo.firstName + ' ' + shippingInfo.lastName,
            email: shippingInfo.email,
            address: {
              line1: shippingInfo.address,
              city: shippingInfo.city,
              state: shippingInfo.province,
              postal_code: shippingInfo.postalCode,
              country: 'PK',
            },
          },
        },
      });

      console.log('Payment result:', paymentResult);

      if (paymentResult.error) {
        console.error('Payment error:', paymentResult.error);
        await cancelPendingOrder(orderId, paymentResult.error.message);
        toast.error(paymentResult.error.message);
        setIsProcessing(false);
        return;
      }

      if (paymentResult.paymentIntent.status !== 'succeeded') {
        console.error('Payment not successful:', paymentResult.paymentIntent.status);
        await cancelPendingOrder(orderId, `Payment status: ${paymentResult.paymentIntent.status}`);
        toast.error('Payment not successful');
        setIsProcessing(false);
        return;
      }
      
      // 4. Confirm payment on backend (to update status and link to order)
      console.log('Confirming payment on backend...');
      try {
        const confirmPaymentRes = await paymentService.confirmPayment({
          paymentId: paymentIntentRes.payment._id,
          paymentIntentId: paymentResult.paymentIntent.id,
          paymentMethod: 'stripe'
        });

        console.log('Payment confirmed:', confirmPaymentRes);
      } catch (confirmError) {
        console.error('Payment confirmation failed:', confirmError);
        // If payment confirmation fails, still show order confirmation
        toast.warning('Order was created and payment processed, but confirmation failed. You can view your order details.');
        clearCart();
        navigate(`/order-confirmation/${orderId}`);
        return;
      }

      toast.success('Order placed and payment successful!');
      clearCart();
      navigate(`/order-confirmation/${orderId}`);
      
    } catch (error) {
      console.error('Order submission error:', error);
      console.error('Error response:', error.response);
      console.error('Error message:', error.message);
      
      // Check if order was created successfully but payment failed
      if (error.response?.data?.orderId || error.response?.data?.order?._id) {
        const failedOrderId = error.response.data.orderId || error.response.data.order._id;
        await cancelPendingOrder(failedOrderId, 'Checkout failed before payment completed');
        toast.error('Payment failed. Your order was cancelled — please try again.');
        return;
      }
      
      // Don't redirect to /orders on error, stay on checkout page
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.message) {
        toast.error(error.message);
      } else {
        toast.error('Failed to place order. Please try again.');
      }
    } finally {
      setIsProcessing(false);
    }
    });

    if (skipped) {
      setIsProcessing(false);
    }
  };

  return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-950/40 p-6 mb-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Checkout - Pakistan</h2>
              
              <form onSubmit={handleSubmitOrder} className="space-y-8">
                {/* Shipping Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Shipping Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={shippingInfo.firstName}
                        onChange={handleShippingChange}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={shippingInfo.lastName}
                        onChange={handleShippingChange}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={shippingInfo.email}
                        onChange={handleShippingChange}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={shippingInfo.phone}
                        onChange={handleShippingChange}
                        placeholder="+92 XXX XXXXXXX"
                        className={inputClass}
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={shippingInfo.address}
                        onChange={handleShippingChange}
                        placeholder="House/Street Address"
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Province *</label>
                      <select
                        name="province"
                        value={shippingInfo.province}
                        onChange={handleShippingChange}
                        className={inputClass}
                        required
                      >
                        <option value="">Select Province</option>
                        {pakistanData.provinces.map(province => (
                          <option key={province} value={province}>{province}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>City *</label>
                      <select
                        name="city"
                        value={shippingInfo.city}
                        onChange={handleShippingChange}
                        className={inputClass}
                        required
                        disabled={!shippingInfo.province}
                      >
                        <option value="">Select City</option>
                        {shippingInfo.province && pakistanData.cities[shippingInfo.province]?.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Postal Code *</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={shippingInfo.postalCode}
                        onChange={handleShippingChange}
                        placeholder="XXXXX"
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Country</label>
                      <input
                        type="text"
                        name="country"
                        value="Pakistan"
                        disabled
                        className={inputDisabledClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Billing Information */}
                <div>
                  <div className="flex items-center mb-4">
                    <input
                      type="checkbox"
                      id="billingSame"
                      checked={billingSameAsShipping}
                      onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                      className="mr-2"
                    />
                    <label htmlFor="billingSame" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Billing address same as shipping
                    </label>
                  </div>

                  {!billingSameAsShipping && (
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Billing Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <label className={labelClass}>Billing Address *</label>
                          <input
                            type="text"
                            name="address"
                            value={billingInfo.address}
                            onChange={handleBillingChange}
                            className={inputClass}
                            required
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Province *</label>
                          <select
                            name="province"
                            value={billingInfo.province}
                            onChange={handleBillingChange}
                            className={inputClass}
                            required
                          >
                            <option value="">Select Province</option>
                            {pakistanData.provinces.map(province => (
                              <option key={province} value={province}>{province}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>City *</label>
                          <select
                            name="city"
                            value={billingInfo.city}
                            onChange={handleBillingChange}
                            className={inputClass}
                            required
                            disabled={!billingInfo.province}
                          >
                            <option value="">Select City</option>
                            {billingInfo.province && pakistanData.cities[billingInfo.province]?.map(city => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Postal Code *</label>
                          <input
                            type="text"
                            name="postalCode"
                            value={billingInfo.postalCode}
                            onChange={handleBillingChange}
                            className={inputClass}
                            required
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Country</label>
                          <input
                            type="text"
                            name="country"
                            value="Pakistan"
                            disabled
                            className={inputDisabledClass}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Payment Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
              <label className={labelClass}>Card Details *</label>
              <CardElement className={`${inputClass} py-3`} />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 w-full disabled:opacity-50"
                >
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);

  // Debug: Check authentication status
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData');
    console.log('Checkout Debug - Token:', !!token);
    console.log('Checkout Debug - User Data:', !!userData);
    console.log('Checkout Debug - isAuthenticated:', isAuthenticated);
    
    if (!token || !isAuthenticated) {
      console.log('Checkout Debug - No token or not authenticated, redirecting to login');
      navigate('/SignIn');
      return;
    }
  }, [isAuthenticated, navigate]);

  const pakistanData = {
    provinces: [
      'Punjab',
      'Sindh', 
      'Khyber Pakhtunkhwa',
      'Balochistan',
      'Gilgit-Baltistan',
      'Azad Jammu and Kashmir',
      'Islamabad Capital Territory'
    ],
    cities: {
      'Punjab': ['Lahore', 'Faisalabad', 'Rawalpindi', 'Multan', 'Gujranwala', 'Sialkot', 'Bahawalpur', 'Sargodha', 'Gujrat', 'Sheikhupura', 'Jhelum', 'Sahiwal', 'Okara', 'Mandi Bahauddin', 'Khanewal', 'Dera Ghazi Khan', 'Rahim Yar Khan', 'Pakpattan', 'Kasur', 'Vehari'],
      'Sindh': ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Nawabshah', 'Mirpur Khas', 'Jacobabad', 'Shikarpur', 'Khairpur', 'Dadu', 'Thatta', 'Badin', 'Sanghar', 'Naushahro Feroze', 'Shaheed Benazirabad', 'Tando Allahyar', 'Tando Muhammad Khan', 'Jamshoro', 'Matiari', 'Umerkot'],
      'Khyber Pakhtunkhwa': ['Peshawar', 'Mardan', 'Mingora', 'Kohat', 'Abbottabad', 'Dera Ismail Khan', 'Mansehra', 'Swabi', 'Nowshera', 'Charsadda', 'Bannu', 'Haripur', 'Karak', 'Lakki Marwat', 'Tank', 'Battagram', 'Shangla', 'Kohistan', 'Torghar', 'Hangu'],
      'Balochistan': ['Quetta', 'Turbat', 'Khuzdar', 'Chaman', 'Hub', 'Sibi', 'Loralai', 'Dera Bugti', 'Zhob', 'Gwadar', 'Ziarat', 'Kalat', 'Mastung', 'Killa Saifullah', 'Nushki', 'Panjgur', 'Washuk', 'Awaran', 'Kech', 'Lasbela'],
      'Gilgit-Baltistan': ['Gilgit', 'Skardu', 'Astore', 'Diamer', 'Ghanche', 'Ghizer', 'Hunza', 'Nagar', 'Shigar'],
      'Azad Jammu and Kashmir': ['Muzaffarabad', 'Mirpur', 'Bhimber', 'Kotli', 'Poonch', 'Bagh', 'Sudhnoti', 'Neelum', 'Hattian Bala', 'Haveli'],
      'Islamabad Capital Territory': ['Islamabad']
    }
  };

  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    country: 'Pakistan'
  });

  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingInfo, setBillingInfo] = useState({
    address: '',
    city: '',
    province: '',
    postalCode: '',
    country: 'Pakistan'
  });

  // Calculate totals
  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    const num = parseFloat(String(price).replace(/[^0-9.-]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = parsePrice(item.product?.price || 0);
    const quantity = item.quantity || 1;
    return acc + price * quantity;
  }, 0);

  const totalDiscount = cartItems.reduce((acc, item) => {
    const originalPrice = parsePrice(item.product?.price || 0);
    const discountedPrice = parsePrice(item.product?.discountPrice || originalPrice);
    const quantity = item.quantity || 1;
    return acc + (originalPrice - discountedPrice) * quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 15 : 0;
  const promoDiscount = appliedPromo ? appliedPromo.discount : 0;
  const total = subtotal - totalDiscount - promoDiscount + deliveryFee;

  // Handle promo code application
  const handleApplyPromoCode = async () => {
    if (!promoCode.trim() || isValidatingPromo) return;

    setIsValidatingPromo(true);
    const { skipped } = await withInFlightGuard('checkout-promo', async () => {
      try {
        const response = await orderService.validatePromoCode(promoCode, subtotal);
        setAppliedPromo(response.promoCode);
        setPromoCode('');
        toast.success('Promo code applied successfully!');
      } catch {
        // Error handled by service
      }
    });
    setIsValidatingPromo(false);
    if (skipped) return;
  };

  const handleRemovePromoCode = () => {
    setAppliedPromo(null);
    toast.info('Promo code removed');
  };

  // Handle form changes
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
    
    // Reset city when province changes
    if (name === 'province') {
      setShippingInfo(prev => ({ ...prev, city: '' }));
    }
  };

  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBillingInfo(prev => ({ ...prev, [name]: value }));
    
    // Reset city when province changes
    if (name === 'province') {
      setBillingInfo(prev => ({ ...prev, city: '' }));
    }
  };

  // Handle billing address toggle
  useEffect(() => {
    if (billingSameAsShipping) {
      setBillingInfo({
        address: shippingInfo.address,
        city: shippingInfo.city,
        province: shippingInfo.province,
        postalCode: shippingInfo.postalCode,
        country: shippingInfo.country
      });
    }
  }, [billingSameAsShipping, shippingInfo]);


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Your cart is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Add some items to your cart before checkout</p>
          <button
            onClick={() => navigate('/Shop')}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Checkout Form */}
            <div className="lg:w-2/3">
              <CheckoutFormContent 
                shippingInfo={shippingInfo}
                billingSameAsShipping={billingSameAsShipping}
                billingInfo={billingInfo}
                cartItems={cartItems}
                subtotal={subtotal}
                totalDiscount={totalDiscount}
                deliveryFee={deliveryFee}
                promoDiscount={promoDiscount}
                total={total}
                appliedPromo={appliedPromo}
                handleShippingChange={handleShippingChange}
                handleBillingChange={handleBillingChange}
                setBillingSameAsShipping={setBillingSameAsShipping}
                isProcessing={isProcessing}
                setIsProcessing={setIsProcessing}
                pakistanData={pakistanData}
              />
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-950/40 p-6 sticky top-8">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Order Summary</h3>
              
              {/* Cart Items */}
              <div className="space-y-3 mb-4">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{item.product?.title}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">
                        Qty: {item.quantity} | {item.selectedColor} | {item.selectedSize}
                      </p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">${(item.product?.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <hr className="my-4 border-gray-200 dark:border-gray-700" />

              {/* Totals */}
              <div className="space-y-2 text-gray-900 dark:text-gray-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Product Discount</span>
                    <span>-${totalDiscount.toFixed(2)}</span>
                  </div>
                )}

                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Promo Code ({appliedPromo.code})</span>
                    <span>-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>

                <hr className="my-2 border-gray-200 dark:border-gray-700" />

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code Section */}
              {!appliedPromo && (
                <div className="mt-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-lg px-3 py-2 text-sm"
                      disabled={isValidatingPromo}
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromoCode}
                      disabled={!promoCode.trim() || isValidatingPromo}
                      className="bg-gray-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-700 disabled:opacity-50"
                    >
                      {isValidatingPromo ? '...' : 'Apply'}
                    </button>
                  </div>
                </div>
              )}

              {appliedPromo && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-green-800">{appliedPromo.code}</p>
                      <p className="text-xs text-green-600">{appliedPromo.description}</p>
                    </div>
                    <button
                      onClick={handleRemovePromoCode}
                      className="text-red-500 text-sm hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </Elements>
  );
};

export default Checkout; 