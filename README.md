# 🛍️ E-Commerce Platform - Final Year Project

A full-stack e-commerce platform built with React, Node.js, and MongoDB featuring comprehensive admin management, user authentication, and advanced marketing tools.

## 🚀 Live Demo

- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:5174/AdminPanel

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI Framework
- **Vite** - Build Tool & Dev Server
- **React Router** - Client-side Routing
- **Tailwind CSS** - Styling Framework
- **Axios** - HTTP Client
- **React Toastify** - Notifications
- **Stripe** - Payment Processing
- **Chart.js** - Data Visualization

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password Hashing
- **Multer** - File Uploads
- **Nodemailer** - Email Services
- **Crypto** - Token Generation

## 📋 Features Overview

### 🔐 Authentication & User Management

#### User Registration & Login
- **Email Verification System**
  - Automatic verification emails for new users
  - Email verification token generation
  - Resend verification email functionality
  - Unverified users cannot access protected routes

- **Secure Authentication**
  - JWT token-based authentication
  - Password hashing with bcryptjs
  - Token refresh mechanism
  - Session management

- **Password Management**
  - Forgot password functionality
  - Password reset via email
  - Secure password reset tokens
  - Password strength validation

#### User Profile Management
- **Profile Information**
  - Username, email, phone number updates
  - Profile picture upload and management
  - Address management (street, city, province, postal code, country)
  - Account settings customization

- **User Dashboard**
  - Personal order history
  - Wishlist management
  - Review history
  - Notification center
  - Account statistics

### 🛒 Shopping Experience

#### Product Management
- **Product Catalog**
  - Browse all products
  - Product categories (Men, Women, Child)
  - Product search functionality
  - Product filtering and sorting
  - Featured products display
  - New arrivals section
  - Top-selling products

- **Product Details**
  - Detailed product information
  - Product images gallery
  - Product reviews and ratings
  - Related products suggestions
  - Stock availability status

#### Shopping Cart
- **Cart Functionality**
  - Add/remove items from cart
  - Update item quantities
  - Cart persistence across sessions
  - Cart total calculation
  - Cart item count display

#### Wishlist System
- **Wishlist Features**
  - Add products to wishlist
  - Remove items from wishlist
  - Clear entire wishlist
  - Wishlist item count
  - Move items from wishlist to cart

#### Order Management
- **Order Processing**
  - Secure checkout process
  - Order confirmation
  - Order tracking
  - Order history
  - Order cancellation
  - Order status updates

#### Payment Integration
- **Stripe Payment Processing**
  - Secure payment processing
  - Multiple payment methods
  - Payment confirmation
  - Refund processing
  - Payment analytics

### 🧪 Testing

#### Payment Testing
- **Stripe Test Cards**
  - **Test Card Number**: `4242 4242 4242 4242`
  - **Expiry Date**: Any future date (e.g., `12/25`)
  - **CVC**: Any 3-digit number (e.g., `123`)
  - **ZIP Code**: Any 5-digit number (e.g., `12345`)

#### Test Scenarios
- **Successful Payment**: Use the test card above
- **Declined Payment**: Use `4000 0000 0000 0002`
- **Insufficient Funds**: Use `4000 0000 0000 9995`
- **Expired Card**: Use `4000 0000 0000 0069`
- **Incorrect CVC**: Use `4000 0000 0000 0127`

### ⭐ Reviews & Ratings
- **Review System**
  - Product reviews and ratings
  - Review submission
  - Review editing and deletion
  - Review moderation
  - Average rating calculation

### 🎯 Marketing & Analytics

#### Marketing Dashboard
- **Campaign Management**
  - Email campaigns
  - Push notifications
  - Banner campaigns
  - Popup campaigns
  - Campaign analytics
  - Campaign performance tracking

#### Loyalty Program
- **Points System**
  - User points accumulation
  - Points redemption
  - Loyalty tiers
  - Reward management
  - Points history

#### Shopping Experience Analytics
- **User Behavior Tracking**
  - Session tracking
  - User activity monitoring
  - Shopping pattern analysis
  - Product recommendations
  - Conversion tracking

### 👨‍💼 Admin Panel

#### Dashboard Overview
- **Real-time Analytics**
  - Sales trends
  - Revenue analytics
  - Product performance
  - Category performance
  - User activity charts
  - Live statistics cards

#### User Management
- **Customer Management**
  - View all users
  - User statistics
  - User role management
  - Individual user deletion
  - Bulk customer deletion
  - User activity monitoring

#### Product Management
- **Inventory Control**
  - Add new products
  - Edit product details
  - Delete products
  - Stock management
  - Product image upload
  - Product categorization

#### Order Management
- **Order Administration**
  - View all orders
  - Order status updates
  - Order tracking management
  - Order modification
  - Order analytics
  - Sales reports

#### Sales Analytics
- **Business Intelligence**
  - Sales performance metrics
  - Revenue analysis
  - Order statistics
  - Customer insights
  - Performance trends

#### Promo Code Management
- **Discount System**
  - Create promo codes
  - Edit promo codes
  - Delete promo codes
  - Promo code validation
  - Usage tracking

#### Feedback Management
- **Customer Feedback**
  - Review moderation
  - Feedback analysis
  - Customer satisfaction tracking
  - Response management

#### System Settings
- **Platform Configuration**
  - System preferences
  - Email settings
  - Notification settings
  - Security settings

### 📧 Email Services

#### Email Functionality
- **Automated Emails**
  - Welcome emails
  - Order confirmation emails
  - Password reset emails
  - Email verification
  - Login notifications
  - Marketing campaigns

#### Email Configuration
- **SMTP Setup**
  - Ethereal Email (development)
  - SMTP configuration
  - Email templates
  - Email delivery tracking

### 🔔 Notifications

#### Notification System
- **User Notifications**
  - Order status updates
  - Payment confirmations
  - Account notifications
  - Marketing notifications
  - Notification preferences

### 📦 Inventory Management

#### Stock Management
- **Inventory Control**
  - Stock level monitoring
  - Low stock alerts
  - Out-of-stock management
  - Stock history tracking
  - Bulk stock updates

### 💳 Payment Management

#### Payment Administration
- **Payment Processing**
  - Payment analytics
  - Refund processing
  - Payment history
  - Payment statistics
  - Transaction monitoring

### 📊 Analytics & Reporting

#### Business Analytics
- **Data Insights**
  - Sales analytics
  - Customer analytics
  - Product analytics
  - Marketing analytics
  - Performance metrics

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FinalYearProject
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Environment Setup**
   Create `.env` file in the backend directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   EMAIL_USER=your_email
   EMAIL_PASS=your_email_password
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

5. **Start the development servers**
   ```bash
   # Start backend server
   cd backend
   npm start

   # Start frontend server (in new terminal)
   cd ..
   npm run dev
   ```

6. **Testing Payment Functionality**
   - Navigate to the checkout page
   - Use Stripe test card: `4242 4242 4242 4242`
   - Any future expiry date (e.g., `12/25`)
   - Any 3-digit CVC (e.g., `123`)
   - Any 5-digit ZIP code (e.g., `12345`)

## �� Project Structure

```
FinalYearProject/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   ├── NavBar/              # Navigation components
│   │   ├── Login/               # Authentication components
│   │   ├── UserProfile/         # User dashboard components
│   │   ├── Checkout/            # Checkout components
│   │   ├── Card/                # Product card components
│   │   └── AddToCart/           # Cart components
│   ├── Pages/                   # Page components
│   ├── Context/                 # React context providers
│   ├── services/                # API services
│   ├── constant/                # Constants and configurations
│   └── components/charts/       # Chart components
├── AdminPanel/                  # Admin panel components
├── backend/                     # Backend source code
│   ├── controllers/             # Route controllers
│   ├── models/                  # Database models
│   ├── routes/                  # API routes
│   ├── middlewares/             # Custom middlewares
│   ├── utils/                   # Utility functions
│   └── scripts/                 # Database scripts
└── public/                      # Static assets
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/verify-email` - Email verification
- `POST /api/auth/resend-verification` - Resend verification

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Add new product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders/:id/cancel` - Cancel order

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `DELETE /api/cart/item/:itemId` - Remove from cart
- `DELETE /api/cart` - Clear cart

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `DELETE /api/wishlist/remove/:productId` - Remove from wishlist
- `DELETE /api/wishlist/clear` - Clear wishlist

### Reviews
- `POST /api/reviews` - Add review
- `GET /api/reviews/product/:productId` - Get product reviews
- `GET /api/reviews/my` - Get user reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Admin
- `GET /api/admin/stats` - Get admin statistics
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:userId` - Delete user
- `DELETE /api/admin/users/customers/all` - Delete all customers

### Marketing
- `POST /api/marketing/campaigns` - Create campaign
- `GET /api/marketing/campaigns` - Get all campaigns
- `GET /api/marketing/campaigns/stats` - Get campaign stats
- `POST /api/marketing/loyalty/users` - Create loyalty program
- `GET /api/marketing/loyalty/stats` - Get loyalty stats

## 🔐 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- Email verification system
- Protected API routes
- Input validation and sanitization
- CORS configuration
- Rate limiting (can be added)

## 📱 Responsive Design

- Mobile-first approach
- Responsive navigation
- Adaptive layouts
- Touch-friendly interfaces
- Cross-browser compatibility

## 🎨 UI/UX Features

- Modern, clean design
- Intuitive navigation
- Loading states and animations
- Error handling with user-friendly messages
- Toast notifications
- Modal dialogs
- Form validation
- Image optimization

## 📈 Performance Features

- Lazy loading of components
- Image optimization
- Code splitting
- Efficient API calls
- Caching strategies
- Database indexing

## 🔄 State Management

- React Context API for global state
- Local state management
- Cart state persistence
- User session management
- Form state management

## 📊 Data Visualization

- Sales trend charts
- Revenue analytics
- Product performance charts
- User activity charts
- Category performance charts
- Real-time statistics

## 🚀 Deployment

### Frontend Deployment
- Build optimization
- Static file serving
- CDN integration
- Environment configuration

### Backend Deployment
- Environment variables
- Database connection
- File upload handling
- Error logging
- Performance monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the database
- Stripe for payment processing
- Tailwind CSS for styling
- All open-source contributors

## 📞 Support

For support and questions:
- Email: your.email@example.com
- GitHub Issues: [Create an issue](https://github.com/yourusername/project/issues)

---

**Note**: This is a comprehensive e-commerce platform with advanced features suitable for production use. Make sure to configure all environment variables and test thoroughly before deployment.
