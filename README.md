# Shopify Clone - Full E-commerce Platform

A complete e-commerce platform built with Next.js 15, featuring all the functionality of Shopify including user authentication, product management, order processing, payment integration, and AI-powered content generation.

## 🚀 Features

### Core E-commerce Features
- **User Authentication & Authorization**
  - User registration and login
  - Email verification
  - Password reset functionality
  - Role-based access (Customer, Admin, Vendor)
  - JWT-based authentication

- **Product Management**
  - Create, read, update, delete products
  - Product variants and options
  - Inventory tracking
  - Product categories and collections
  - SEO optimization
  - Image upload and management

- **Shopping Cart & Checkout**
  - Add/remove items from cart
  - Update quantities
  - Persistent cart across sessions
  - Multiple payment methods

- **Order Management**
  - Order creation and tracking
  - Order status updates
  - Email notifications
  - Order history

### Payment & Integration
- **Razorpay Integration**
  - Secure payment processing
  - Payment verification
  - Refund handling
  - Multiple payment methods

- **Email System (Node Mailer)**
  - Welcome emails
  - Order confirmations
  - Shipping notifications
  - Password reset emails

- **Cloudinary Integration**
  - Image upload and optimization
  - Multiple image transformations
  - CDN delivery
  - Automatic format optimization

### AI-Powered Features
- **Gemini AI Integration**
  - AI-generated product descriptions
  - SEO-optimized titles and meta descriptions
  - Marketing copy generation
  - Product tags and keywords
  - Content optimization

### Database & Backend
- **MongoDB with Mongoose**
  - User management
  - Product catalog
  - Order tracking
  - Cart persistence
  - Category management

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Payments**: Razorpay
- **Email**: Node Mailer
- **File Storage**: Cloudinary
- **AI**: Google Gemini API
- **Icons**: Font Awesome

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Gmail account for email functionality
- Cloudinary account for image storage
- Razorpay account for payments
- Google AI Studio account for Gemini API

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopify-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/shopify-clone
   # For production: mongodb+srv://username:password@cluster.mongodb.net/shopify-clone

   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
   JWT_EXPIRES_IN=7d

   # Email Configuration (Node Mailer)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_FROM=noreply@shopify-clone.com

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret

   # Razorpay Configuration
   RAZORPAY_KEY_ID=your-razorpay-key-id
   RAZORPAY_KEY_SECRET=your-razorpay-key-secret

   # Gemini AI Configuration
   GEMINI_API_KEY=your-gemini-api-key

   # App Configuration
   APP_URL=http://localhost:3000
   APP_NAME=Shopify Clone
   ```

4. **Set up external services**

   **MongoDB Setup:**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in your `.env.local`

   **Gmail Setup (for emails):**
   - Enable 2-factor authentication on your Gmail account
   - Generate an App Password
   - Use your Gmail and App Password in the environment variables

   **Cloudinary Setup:**
   - Create a Cloudinary account
   - Get your Cloud Name, API Key, and API Secret
   - Add them to your environment variables

   **Razorpay Setup:**
   - Create a Razorpay account
   - Get your Key ID and Key Secret from the dashboard
   - Add them to your environment variables

   **Gemini AI Setup:**
   - Go to Google AI Studio
   - Create an API key
   - Add it to your environment variables

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (with pagination, search, filters)
- `POST /api/products` - Create new product

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart` - Remove item from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order

### Payments
- `POST /api/payments/verify` - Verify Razorpay payment

### File Upload
- `POST /api/upload` - Upload images to Cloudinary

### AI Content Generation
- `POST /api/ai/generate-content` - Generate AI content for products

## 🎨 Features Overview

### User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design inspired by Shopify
- **Smooth Animations**: CSS animations and transitions
- **Fast Loading**: Optimized images and code splitting

### Admin Features
- **Product Management**: Full CRUD operations for products
- **Order Management**: Track and update order status
- **User Management**: Manage customer accounts
- **Analytics**: Sales and performance metrics

### Customer Features
- **Product Browsing**: Search, filter, and browse products
- **Shopping Cart**: Add items, update quantities, checkout
- **Order Tracking**: Track order status and history
- **User Profile**: Manage account information

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Protection against abuse
- **CORS Configuration**: Secure cross-origin requests

## 🚀 Deployment

### Vercel Deployment
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The application can be deployed on any platform that supports Next.js:
- Netlify
- AWS
- DigitalOcean
- Heroku

## 📱 Mobile Responsiveness

The application is fully responsive and works seamlessly across:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes. Please respect Shopify's terms of service and trademarks.

## 🆘 Support

If you encounter any issues:
1. Check the environment variables
2. Ensure all external services are properly configured
3. Check the console for error messages
4. Verify database connection

## 🔮 Future Enhancements

- [ ] Advanced analytics dashboard
- [ ] Multi-vendor marketplace
- [ ] Subscription management
- [ ] Advanced inventory management
- [ ] Multi-language support
- [ ] Advanced SEO features
- [ ] Social media integration
- [ ] Advanced AI features

---

**Note**: This is a clone project for educational purposes. All Shopify trademarks and copyrights belong to Shopify Inc.# shopyfy-app-
# shopyfy-app-
