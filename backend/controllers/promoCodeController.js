import PromoCode from '../models/PromoCode.js';

// Validate promo code
export const validatePromoCode = async (req, res) => {
  try {
    const { code, subtotal } = req.body;
    
    if (!code || !subtotal) {
      return res.status(400).json({
        success: false,
        message: 'Promo code and subtotal are required'
      });
    }

    const promoCode = await PromoCode.findOne({ 
      code: code.toUpperCase(),
      isActive: true 
    });

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Invalid promo code'
      });
    }

    // Check if promo code is valid
    if (!promoCode.isValid()) {
      return res.status(400).json({
        success: false,
        message: 'Promo code has expired or is no longer valid'
      });
    }

    // Check minimum order amount
    if (subtotal < promoCode.minimumOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount of $${promoCode.minimumOrderAmount} required for this promo code`
      });
    }

    // Calculate discount
    const discount = promoCode.calculateDiscount(subtotal);
    const finalTotal = subtotal - discount;

    res.json({
      success: true,
      promoCode: {
        code: promoCode.code,
        description: promoCode.description,
        discountType: promoCode.discountType,
        discountValue: promoCode.discountValue,
        discount: discount,
        finalTotal: finalTotal
      }
    });

  } catch (error) {
    console.error('Error validating promo code:', error);
    res.status(500).json({
      success: false,
      message: 'Error validating promo code'
    });
  }
};

// Create promo code (Admin only)
export const createPromoCode = async (req, res) => {
  try {
    const {
      code,
      description,
      discountType,
      discountValue,
      minimumOrderAmount,
      maximumDiscount,
      usageLimit,
      validUntil,
      applicableCategories,
      applicableProducts
    } = req.body;

    // Check if promo code already exists
    const existingCode = await PromoCode.findOne({ code: code.toUpperCase() });
    if (existingCode) {
      return res.status(400).json({
        success: false,
        message: 'Promo code already exists'
      });
    }

    const promoCode = new PromoCode({
      code: code.toUpperCase(),
      description,
      discountType,
      discountValue,
      minimumOrderAmount: minimumOrderAmount || 0,
      maximumDiscount,
      usageLimit,
      validUntil: new Date(validUntil),
      applicableCategories,
      applicableProducts,
      createdBy: req.user.id
    });

    await promoCode.save();

    res.status(201).json({
      success: true,
      message: 'Promo code created successfully',
      promoCode
    });

  } catch (error) {
    console.error('Error creating promo code:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating promo code'
    });
  }
};

// Get all promo codes (Admin only)
export const getAllPromoCodes = async (req, res) => {
  try {
    const promoCodes = await PromoCode.find()
      .populate('createdBy', 'username email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      promoCodes
    });

  } catch (error) {
    console.error('Error fetching promo codes:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching promo codes'
    });
  }
};

// Update promo code (Admin only)
export const updatePromoCode = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const promoCode = await PromoCode.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    res.json({
      success: true,
      message: 'Promo code updated successfully',
      promoCode
    });

  } catch (error) {
    console.error('Error updating promo code:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating promo code'
    });
  }
};

// Delete promo code (Admin only)
export const deletePromoCode = async (req, res) => {
  try {
    const { id } = req.params;

    const promoCode = await PromoCode.findByIdAndDelete(id);

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    res.json({
      success: true,
      message: 'Promo code deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting promo code:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting promo code'
    });
  }
};

// Increment usage count (called when order is placed)
export const incrementUsageCount = async (code) => {
  try {
    const promoCode = await PromoCode.findOne({ code: code.toUpperCase() });
    if (promoCode) {
      promoCode.usedCount += 1;
      await promoCode.save();
    }
  } catch (error) {
    console.error('Error incrementing promo code usage:', error);
  }
}; 