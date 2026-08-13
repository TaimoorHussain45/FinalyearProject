export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/";
export const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_URL || "http://localhost:5000/";
export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "";

export const Routes = {
  // Auth routes
  LOGIN: "auth/login",
  REGISTER: "auth/register",
  USERPROFILE: "auth/profile",
  FORGOTPASSWORD: "auth/forgot-password",
  RESETPASSWORD: "auth/reset-password",
  VERIFYEMAIL: "auth/verify-email",
  RESENDVERIFICATION: "auth/resend-verification",
  UPDATEPROFILE: "auth/profile",
  UPDATEADDRESS: "auth/address",
  UPLOADPROFILEIMAGE: "auth/profile-image",
  GETUSERNOTIFICATIONS: "auth/notifications",
  MARKUSERNOTIFICATIONSREAD: "auth/notifications/read",

  // Product routes
  PRODUCTS: "products",
  PRODUCT: "products",
  GETALLPRODUCTS: "products",
  GETPRODUCTBYID: "products",
  ADDPRODUCT: "products",
  UPDATEPRODUCT: "products",
  DELETEPRODUCT: "products",
  UPLOADIMAGE: "products/upload-image",
  FEATUREDPRODUCTS: "products/featured",
  NEWPRODUCTS: "products/new",
  TOPSELLINGPRODUCTS: "products/top-selling",
  UPDATESTOCK: "products/stock",
  
  // Order routes
  ORDERS: "orders",
  MYORDERS: "orders/my-orders",
  GETMYORDERS: "orders/my-orders",
  ORDERSTATS: "orders/stats",
  ORDER: "orders",
  CANCELORDER: "orders",
  ORDERNOTIFICATIONS: "orders",
  
  // Admin order routes
  ADMINORDERS: "orders/admin/all",
  ORDERANALYTICS: "orders/admin/analytics",
  ADMINORDERSTATUS: "orders/admin",
  ADMINORDERMODIFY: "orders/admin",
  ADMINORDERTRACKING: "orders/admin",
  
  // Cart routes
  CART: "cart",
  GETCART: "cart", // Added for consistency
  ADDTOCART: "cart", // Corrected to match backend POST /api/cart
  REMOVEFROMCART: "cart/item", // Corrected to match backend DELETE /api/cart/item/:itemId
  CLEARCART: "cart", // Corrected to match backend DELETE /api/cart
  
  // Wishlist routes
  WISHLIST: "wishlist",
  GETWISHLIST: "wishlist",
  ADDTOWISHLIST: "wishlist/add",
  REMOVEFROMWISHLIST: "wishlist/remove",
  CLEARWISHLIST: "wishlist/clear",
  CHECKWISHLISTITEM: "wishlist/check",
  
  // Review routes
  REVIEWS: "reviews",
  ADDREVIEW: "reviews", // Corrected to match backend POST /api/reviews
  UPDATEREVIEW: "reviews", // To be implemented in backend as PUT /api/reviews/:id
  DELETEREVIEW: "reviews", // Corrected to match backend DELETE /api/reviews/:id
  GETPRODUCTREVIEWS: "reviews/product",
  GETMYREVIEWS: "reviews/my",
  
  // Promo code routes
  PROMOCODES: "promocodes",
  VALIDATEPROMOCODE: "promocodes/validate",
  CREATEPROMOCODE: "promocodes",
  GETALLPROMOCODES: "promocodes",
  UPDATEPROMOCODE: "promocodes",
  DELETEPROMOCODE: "promocodes",
  
  // Admin routes
  ADMINSTATS: "admin/stats",
  ADMINUSERS: "admin/users",
  ADMINACTIVITY: "admin/activity",
  ADMINSETTINGS: "admin/settings",
  ADMINFEEDBACK: "admin/feedback",
  SALESANALYTICS: "admin/sales-analytics",
  DELETEUSER: "admin/users",
  DELETEALLCUSTOMERS: "admin/users/customers/all",
  
  // Inventory routes
  INVENTORYOVERVIEW: "inventory/overview",
  INVENTORYANALYTICS: "inventory/analytics",
  INVENTORYEXPORT: "inventory/export",
  LOWSTOCKPRODUCTS: "inventory/low-stock",
  OUTOFSTOCKPRODUCTS: "inventory/out-of-stock",
  UPDATEPRODUCTSTOCK: "inventory/stock/update",
  BULKUPDATESTOCK: "inventory/stock/bulk-update",
  STOCKHISTORY: "inventory/stock/history",
  INVENTORYALERTS: "inventory/alerts",
  RESOLVEALERT: "inventory/alerts",
  SETINVENTORYTHRESHOLDS: "inventory/thresholds",
  
  // Payment routes
  CREATEPAYMENTINTENT: "payments/create-intent",
  CONFIRMPAYMENT: "payments/confirm",
  GETUSERPAYMENTS: "payments/my-payments",
  GETPAYMENTBYID: "payments",
  PROCESSREFUND: "payments",
  CANCELPAYMENT: "payments",
  GETPAYMENTSTATS: "payments/stats",
  GETPAYMENTANALYTICS: "payments/analytics",
  GETALLPAYMENTS: "payments/admin/all",
  ADMINPAYMENTANALYTICS: "payments/admin/analytics",
  ADMINPROCESSREFUND: "payments/admin",
  
  // Notification routes
  GETUSERNOTIFICATIONS: "notifications/my-notifications",
  GETNOTIFICATIONBYID: "notifications",
  MARKNOTIFICATIONREAD: "notifications/mark-read",
  ARCHIVENOTIFICATIONS: "notifications/archive",
  GETNOTIFICATIONSTATS: "notifications/stats",
  DELETENOTIFICATION: "notifications",
  GETALLNOTIFICATIONS: "notifications/admin/all",
  CREATENOTIFICATION: "notifications/admin/create",
  CREATEBULKNOTIFICATIONS: "notifications/admin/bulk-create",
  DELETEEXPIREDNOTIFICATIONS: "notifications/admin/expired",
  
  // Return routes
  CREATERETURNREQUEST: "returns/create",
  GETUSERRETURNS: "returns/my-returns",
  GETRETURNSTATS: "returns/stats",
  GETRETURNBYID: "returns",
  CANCELRETURNREQUEST: "returns",
  GETALLRETURNS: "returns/admin/all",
  GETURGENTRETURNS: "returns/admin/urgent",
  APPROVERETURN: "returns/admin",
  REJECTRETURN: "returns/admin",
  MARKRETURNRECEIVED: "returns/admin",
  PROCESSRETURN: "returns/admin",
  COMPLETERETURN: "returns/admin",
  UPDATERETURNPRIORITY: "returns/admin",
  GENERATERETURNSHIPPINGLABEL: "returns/admin",
  
  // Marketing routes
  CREATECAMPAIGN: "marketing/campaigns",
  GETALLCAMPAIGNS: "marketing/campaigns",
  GETCAMPAIGNBYID: "marketing/campaigns",
  UPDATECAMPAIGN: "marketing/campaigns",
  DELETECAMPAIGN: "marketing/campaigns",
  ACTIVATECAMPAIGN: "marketing/campaigns",
  GETCAMPAIGNSTATS: "marketing/campaigns/stats",
  EXECUTECAMPAIGN: "marketing/campaigns",
  
  // Loyalty routes
  CREATELOYALTYPROGRAM: "marketing/loyalty/users",
  GETUSERLOYALTYPROGRAM: "marketing/loyalty/my-program",
  ADDPOINTS: "marketing/loyalty/users",
  REDEEMPOINTS: "marketing/loyalty/redeem",
  GETLOYALTYSTATS: "marketing/loyalty/stats",
  
  // Shopping Experience routes
  TRACKACTIVITY: "marketing/experience/track",
  STARTSESSION: "marketing/experience/session/start",
  ENDSESSION: "marketing/experience/session/end",
  GETUSERSHOPPINGEXPERIENCE: "marketing/experience/my-experience",
  GETSHOPPINGEXPERIENCESTATS: "marketing/experience/stats",
  GENERATERECOMMENDATIONS: "marketing/experience/recommendations"
};
