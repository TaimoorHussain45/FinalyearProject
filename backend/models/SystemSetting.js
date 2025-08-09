import mongoose from 'mongoose';

const systemSettingSchema = new mongoose.Schema({
  storeName: { type: String, default: 'SHOP.CO' },
  contactEmail: { type: String, default: 'taimoorhussain279@gmail.com' },
  phoneNumber: { type: String, default: '+92 309 7038239' },
  currency: { type: String, default: 'USD' },
  taxRate: { type: String, default: '15.0' },
  shippingRate: { type: String, default: '5.99' },
  expressShippingRate: { type: String, default: '12.99' },
  sameDayShippingRate: { type: String, default: '19.99' },
  requireAdminCode: { type: Boolean, default: true },
  twoFactorAuth: { type: Boolean, default: true },
  userSelfRegistration: { type: Boolean, default: true },
  maintenanceMode: { type: Boolean, default: false },
  // Notification settings
  emailNotifications: { type: Boolean, default: true },
  orderNotifications: { type: Boolean, default: true },
  lowStockNotifications: { type: Boolean, default: true },
  systemAlerts: { type: Boolean, default: true },
  securityAlerts: { type: Boolean, default: true },
  // Business information
  foundedYear: { type: String, default: '2020' },
  businessType: { type: String, default: "Pakistan's premier fashion destination" },
  customerCount: { type: String, default: '50,000+' },
  productCount: { type: String, default: '1000+' },
  // Store locations
  storeLocations: { 
    type: [String], 
    default: [
      'Karachi: Shop #15, Dolmen Mall',
      'Lahore: Shop #8, Packages Mall', 
      'Islamabad: Shop #12, Centaurus Mall'
    ] 
  },
  // Support hours
  supportHours: { type: String, default: '9 AM - 9 PM' },
  emergencySupport: { type: String, default: '24/7' },
  // About Us and Contact Us content
  aboutUsContent: { type: String, default: '' },
  contactUsContent: { type: String, default: '' },
  // Team members
  team: [
    {
      name: { type: String, required: true },
      role: { type: String, required: true },
      imageUrl: { type: String, required: true }
    }
  ],
}, { timestamps: true });

export default mongoose.model('SystemSetting', systemSettingSchema); 