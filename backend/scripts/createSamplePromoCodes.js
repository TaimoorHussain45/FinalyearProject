import mongoose from 'mongoose';
import PromoCode from '../models/PromoCode.js';
import dotenv from 'dotenv';

dotenv.config();

const samplePromoCodes = [
  {
    code: 'WELCOME10',
    description: 'Welcome discount - 10% off your first order',
    discountType: 'percentage',
    discountValue: 10,
    minimumOrderAmount: 0,
    maximumDiscount: 50,
    usageLimit: 100,
    validUntil: new Date('2024-12-31'),
    applicableCategories: ['All'],
    isActive: true
  },
  {
    code: 'SAVE20',
    description: 'Save 20% on orders over $100',
    discountType: 'percentage',
    discountValue: 20,
    minimumOrderAmount: 100,
    maximumDiscount: 100,
    usageLimit: 50,
    validUntil: new Date('2024-12-31'),
    applicableCategories: ['All'],
    isActive: true
  },
  {
    code: 'FREESHIP',
    description: 'Free shipping on orders over $50',
    discountType: 'fixed',
    discountValue: 15, // Shipping cost
    minimumOrderAmount: 50,
    maximumDiscount: 15,
    usageLimit: 200,
    validUntil: new Date('2024-12-31'),
    applicableCategories: ['All'],
    isActive: true
  },
  {
    code: 'FLASH25',
    description: 'Flash sale - 25% off everything',
    discountType: 'percentage',
    discountValue: 25,
    minimumOrderAmount: 0,
    maximumDiscount: 75,
    usageLimit: 25,
    validUntil: new Date('2024-06-30'),
    applicableCategories: ['All'],
    isActive: true
  },
  {
    code: 'NEWUSER',
    description: 'New user special - $10 off',
    discountType: 'fixed',
    discountValue: 10,
    minimumOrderAmount: 25,
    maximumDiscount: 10,
    usageLimit: 1000,
    validUntil: new Date('2024-12-31'),
    applicableCategories: ['All'],
    isActive: true
  }
];

const createSamplePromoCodes = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing promo codes (optional)
    await PromoCode.deleteMany({});
    console.log('Cleared existing promo codes');

    // Create sample promo codes
    const createdPromoCodes = await PromoCode.insertMany(samplePromoCodes);
    console.log(`Created ${createdPromoCodes.length} sample promo codes:`);
    
    createdPromoCodes.forEach(promo => {
      console.log(`- ${promo.code}: ${promo.description}`);
    });

    console.log('Sample promo codes created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating sample promo codes:', error);
    process.exit(1);
  }
};

createSamplePromoCodes(); 