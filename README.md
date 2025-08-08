# FyProject - E-Commerce Platform

A full-stack e-commerce platform built with React, Node.js, and MongoDB. This project includes a comprehensive admin panel, inventory management, payment processing, and customer management features.

## 🚀 Features

### Customer Features

- **User Authentication & Authorization**

  - User registration with email verification
  - Login/logout functionality
  - Password reset via email
  - JWT-based authentication
  - Role-based access control (User/Admin)

- **Product Management**

  - Product browsing with categories (Men, Women, Children)
  - Product search and filtering
  - Product details with images and specifications
  - Product reviews and ratings
  - Wishlist functionality

- **Shopping Experience**

  - Shopping cart management
  - Checkout process
  - Order tracking
  - Payment processing (PayPal integration)
  - Order history and management
  - Return and refund requests

- **User Profile**
  - Profile management
  - Address management
  - Order history
  - Payment history
  - Notification preferences

### Admin Features

- **Dashboard Overview**

  - Sales analytics and reports
  - User activity monitoring
  - Revenue tracking
  - Performance metrics

- **Product Management**

  - Add/edit/delete products
  - Inventory management
  - Stock tracking and alerts
  - Product categorization
  - Image upload and management

- **Order Management**

  - View all orders
  - Order status updates
  - Shipping tracking
  - Refund processing
  - Order analytics

- **User Management**

  - User list and details
  - User activity monitoring
  - Role management
  - User feedback management

- **Marketing Tools**

  - Promo code management
  - Campaign creation and management
  - Loyalty program management
  - Customer segmentation
  - Email marketing integration

- **Inventory Management**
  - Stock level monitoring
  - Low stock alerts
  - Inventory analytics
  - Bulk stock updates
  - Supplier management

## 🛠️ Technology Stack

### Frontend

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Axios** - HTTP client
- **React Context** - State management
- **React Toastify** - Notifications
- **Recharts** - Data visualization

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email sending
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

### Database Models

- **User** - User accounts and profiles
- **Product** - Product catalog with variants
- **Order** - Order management
- **Cart** - Shopping cart
- **Wishlist** - User wishlists
- **Review** - Product reviews
- **Payment** - Payment processing
- **Return** - Return and refund management
- **Notification** - User notifications
- **PromoCode** - Discount codes
- **LoyaltyProgram** - Customer loyalty
- **ShoppingExperience** - User behavior tracking
- **Campaign** - Marketing campaigns
- **Feedback** - Customer feedback
- **SystemSetting** - Application settings

## 📁 Project Structure

```
FinalYearProject/
├── src/                          # Frontend source code
│   ├── component/                # React components
│   │   ├── AboutProduct/         # Product detail components
│   │   ├── AddToCart/           # Cart management
│   │   ├── Card/                # Product cards
│   │   ├── Carosouls/           # Carousel components
│   │   ├── Checkout/            # Checkout process
│   │   ├── DressModels/         # Model display
│   │   ├── Filters/             # Product filters
│   │   ├── Footer/              # Footer component
│   │   ├── layout/              # Layout components
│   │   ├── Login/               # Authentication
│   │   ├── NavBar/              # Navigation
│   │   ├── Subscribe Page/      # Newsletter subscription
│   │   └── UserProfile/         # User profile management
│   ├── Pages/                   # Page components
│   ├── Context/                 # React context providers
│   ├── constant/                # Constants and configurations
│   ├── services/                # API services
│   └── utils/                   # Utility functions
├── AdminPanel/                  # Admin panel components
├── backend/                     # Backend source code
│   ├── controllers/             # Route controllers
│   ├── models/                  # Database models
│   ├── routes/                  # API routes
│   ├── middlewares/             # Express middlewares
│   ├── utils/                   # Utility functions
│   ├── scripts/                 # Database scripts
│   └── public/                  # Static files
└── public/                      # Public assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd FyProject
   ```

2. **Install frontend dependencies**

   ```bash
   npm install
   ```

3. **Install backend dependencies**

   ```bash
   cd FinalYearProject/backend
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in `FinalYearProject/backend/`:

   ```env
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/fyproject

   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Email Configuration
   EMAIL_HOST=smtp.ethereal.email
   EMAIL_PORT=587
   EMAIL_USER=your_ethereal_user@ethereal.email
   EMAIL_PASS=your_ethereal_password
   EMAIL_FROM=no-reply@yourdomain.com
   EMAIL_FROM_NAME=Your App Name

   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=30d

   # Base URL for email verification links
   BASE_URL=http://localhost:3000

   # File Upload Configuration
   MAX_FILE_UPLOAD=5000000
   ```

5. **Generate email credentials (for development)**

   ```bash
   cd FinalYearProject/backend
   node scripts/generateEtherealCredentials.js
   ```

   Copy the generated credentials to your `.env` file.

6. **Start the development servers**

   **Backend:**

   ```bash
   cd FinalYearProject/backend
   npm run dev
   ```

   **Frontend:**

   ```bash
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Admin Panel: http://localhost:3000/AdminPanel

## 📊 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/verify-email` - Email verification

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders

- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status

### Cart

- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Admin

- `GET /api/admin/stats` - Get admin statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/analytics` - Get analytics data

## 🔧 Configuration

### Database Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGODB_URI` in your `.env` file
3. The application will automatically create collections

### Email Configuration

For development, use Ethereal Email:

1. Run the credential generation script
2. Update your `.env` file with the generated credentials
3. View sent emails at https://ethereal.email/

For production, use a real email service:

- Gmail SMTP
- SendGrid
- Mailgun
- AWS SES

### File Upload

- Images are stored in `public/uploads/`
- Maximum file size: 5MB
- Supported formats: JPG, PNG, GIF, WebP

## 🧪 Testing

### Backend Testing

```bash
cd FinalYearProject/backend
npm test
```

### Frontend Testing

```bash
npm test
```

## 📦 Deployment

### Backend Deployment

1. Set up environment variables for production
2. Use PM2 or similar process manager
3. Set up MongoDB Atlas for database
4. Configure email service for production

### Frontend Deployment

1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update API base URL for production

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation and sanitization
- File upload security
- Rate limiting (can be added)
- HTTPS enforcement (production)

## 📈 Performance Optimization

- Image optimization and compression
- Lazy loading for components
- Database indexing
- Caching strategies
- CDN for static assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Version History

- **v1.0.0** - Initial release with basic e-commerce features
- **v1.1.0** - Added admin panel and inventory management
- **v1.2.0** - Enhanced payment processing and user experience
- **v1.3.0** - Added marketing tools and analytics

---

**Note:** This is a comprehensive e-commerce platform designed for learning and development purposes. For production use, additional security measures, testing, and optimization should be implemented.

## 📋 Functional and Non-Functional Requirements

### Functional Requirements

- **User Authentication & Authorization**: Registration, login, logout, password reset, email verification, JWT-based authentication, and role-based access control.
- **Product Management**: Browse, search, filter, view details, review, rate, wishlist, add/edit/delete products, inventory management, stock tracking, categorization, and image upload.
- **Shopping Experience**: Cart management, checkout, order tracking, payment processing (PayPal), order history, returns, and refunds.
- **User Profile**: Manage profile, addresses, order/payment history, and notification preferences.
- **Admin Panel**: Dashboard overview, analytics, user activity, revenue tracking, performance metrics.
- **Order Management**: View/update orders, shipping tracking, refund processing, and analytics.
- **User Management**: List users, monitor activity, manage roles, handle feedback.
- **Marketing Tools**: Promo codes, campaigns, loyalty programs, segmentation, email marketing.
- **Inventory Management**: Stock monitoring, low stock alerts, analytics, bulk updates, supplier management.
- **API Endpoints**: RESTful APIs for authentication, products, orders, cart, admin, etc.
- **Database Models**: User, Product, Order, Cart, Wishlist, Review, Payment, Return, Notification, PromoCode, LoyaltyProgram, ShoppingExperience, Campaign, Feedback, SystemSetting.

### Non-Functional Requirements

- **Technology Stack**: React 19, Vite, React Router, Tailwind CSS, Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Nodemailer, Multer, CORS, etc.
- **Security**: JWT authentication, password hashing, CORS, input validation, file upload security, rate limiting, HTTPS enforcement.
- **Performance**: Image optimization, lazy loading, database indexing, caching, CDN for static assets.
- **Usability**: Responsive UI, modern design, notifications, user feedback.
- **Reliability**: Error handling, logging, email verification, password reset, refund/return management.
- **Scalability**: Modular structure, bulk operations, cloud deployment readiness.
- **Maintainability**: Clear structure, documentation, testing, version history.
- **Deployment**: Local and production setup instructions, support for Vercel, Netlify, MongoDB Atlas, email services.

Start-Sleep -Seconds 5; $body = @{username="admin"; email="admin@example.com"; password="admin123"; role="admin"} | ConvertTo-Json; Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
Start-Sleep -Seconds 5; $body = @{username="admin"; email="taimoorhussain279@gmail.com"; password="qqWW1234"; role="admin"} | ConvertTo-Json; Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
