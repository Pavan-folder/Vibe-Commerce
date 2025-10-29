# Vibe Commerce - Modern Full-Stack Shopping Cart App

A modern, feature-rich full-stack e-commerce shopping cart application built with cutting-edge technologies. This app provides a seamless shopping experience with advanced UI/UX, real-time search, and comprehensive cart management.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend│    │  Express Backend │    │   MongoDB       │
│   (Port 3002)   │◄──►│   (Port 5000)   │◄──►│   Database      │
│                 │    │                 │    │                 │
│ • Modern UI/UX  │    │ • RESTful APIs  │    │ • Cart Items    │
│ • Search/Filter │    │ • Error Handling│    │ • Products      │
│ • Toast Notifs  │    │ • CORS Support  │    │ • Checkout      │
│ • Responsive    │    │ • Logging       │    │ • Persistence   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Tech Stack

### Backend
- **Runtime**: Node.js (v14+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Additional**: CORS, Body-parser, Dotenv

### Frontend
- **Framework**: React.js (Create React App)
- **Styling**: Custom CSS with Modern Design
- **Icons**: Font Awesome 6.0
- **Notifications**: React Toastify
- **HTTP Client**: Axios
- **Typography**: Google Fonts (Roboto)

### Development Tools
- **Build Tool**: Webpack (via CRA)
- **Package Manager**: npm
- **Version Control**: Git
- **Code Quality**: ESLint

## ✨ Features

### 🛒 Core Shopping Features
- **Product Catalog**: Dynamic product grid with modern card design
- **Real-time Search**: Instant product filtering by name
- **Smart Cart**: Add, remove, update quantities with persistence
- **Order Summary**: Detailed checkout with itemized totals
- **Receipt Generation**: Professional order confirmation

### 🎨 Modern UI/UX
- **Gradient Design**: Beautiful purple-blue gradient theme
- **Smooth Animations**: Hover effects and transitions
- **Responsive Layout**: Mobile-first design approach
- **Loading States**: Spinners and progress indicators
- **Toast Notifications**: User feedback for all actions
- **Icon Integration**: Font Awesome icons throughout

### 🔧 Technical Features
- **RESTful APIs**: Clean, documented endpoints
- **Error Handling**: Comprehensive error management
- **Data Persistence**: MongoDB storage for cart and orders
- **CORS Support**: Cross-origin resource sharing
- **Environment Config**: Secure configuration management

## 📋 API Endpoints

### Products
```
GET /api/products
├── Response: Array of product objects
├── Fields: id, name, price
└── Purpose: Retrieve all available products
```

### Cart Management
```
POST /api/cart
├── Body: { productId: string, qty: number }
├── Response: Updated cart object
└── Purpose: Add/update item in cart

GET /api/cart
├── Response: { items: [...], total: number }
├── Purpose: Get current cart contents
└── Fields: items (with qty, price, total), cart total

DELETE /api/cart/:id
├── Params: id (product ID)
├── Response: Updated cart object
└── Purpose: Remove item from cart
```

### Checkout
```
POST /api/checkout
├── Body: { cartItems: [...] }
├── Response: { _id, total, timestamp }
└── Purpose: Process order and generate receipt
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (running locally or cloud) - [Download](https://www.mongodb.com/)
- npm or yarn package manager
- Git for version control

### Installation

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd vibe-commerce-cart
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install

   # Create environment file
   cp .env.example .env
   # Edit .env with your MongoDB connection string
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

Create `.env` file in backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
NODE_ENV=development
```

## 🚀 Running the Application

### Development Mode

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server runs on: `http://localhost:5000`

2. **Start Frontend Server**
   ```bash
   cd frontend
   npm start
   ```
   App runs on: `http://localhost:3002`

3. **Access Application**
   Open browser: `http://localhost:3002`

### Production Build

```bash
cd frontend
npm run build
```

## 🧪 Testing the Application

### User Flow Testing
```
1. Browse Products → Search/Filter → Add to Cart
2. View Cart → Update Quantities → Remove Items
3. Checkout → Enter Details → Confirm Order
4. View Receipt → Return to Shopping
```

### API Testing
```bash
# Test products endpoint
curl http://localhost:5000/api/products

# Test cart operations
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId": "1", "qty": 2}'
```

## 📁 Project Structure

```
vibe-commerce-cart/
├── backend/
│   ├── models/
│   │   ├── Product.js          # Product schema
│   │   ├── CartItem.js         # Cart item schema
│   │   └── Checkout.js         # Order schema
│   ├── package.json            # Backend dependencies
│   ├── server.js               # Express server setup
│   └── .env                    # Environment variables
├── frontend/
│   ├── public/
│   │   ├── index.html          # HTML template with Font Awesome
│   │   └── manifest.json       # PWA manifest
│   ├── src/
│   │   ├── components/
│   │   │   ├── Products.js     # Product catalog with search
│   │   │   ├── Cart.js         # Cart management
│   │   │   ├── Checkout.js     # Order processing
│   │   │   └── Toast.js        # Notification system
│   │   ├── App.js              # Main app component
│   │   ├── App.css             # Modern styling
│   │   └── index.js            # React entry point
│   └── package.json            # Frontend dependencies
├── README.md                   # This file
└── TODO.md                     # Development tasks
```

## 🎯 Key Components Flow

### Frontend Data Flow
```
User Action → Component → Axios → API → MongoDB
      ↓           ↓         ↓      ↓       ↓
   UI Update ← State ← Response ← Server ← Data
```

### Component Hierarchy
```
App
├── Header (Navigation)
├── Products
│   ├── SearchBar
│   └── ProductGrid
│       └── ProductCard
├── Cart
│   └── CartItem
├── Checkout
│   ├── OrderSummary
│   └── Receipt
└── Toast (Notifications)
```

## 🔧 Development

### Available Scripts

**Backend:**
```bash
npm start      # Start development server
npm test       # Run tests (if implemented)
```

**Frontend:**
```bash
npm start      # Start development server
npm run build  # Create production build
npm test       # Run test suite
npm run eject  # Eject from CRA
```

### Code Quality
- ESLint configuration for code consistency
- Prettier for code formatting (recommended)
- Component-based architecture for maintainability

## 🚀 Deployment

### GitHub Repository
1. Create new repository on GitHub
2. Push code: `git push origin main`
3. Ensure all dependencies are in package.json
4. Configure MongoDB for production environment

### Environment Variables for Production
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/prod
NODE_ENV=production
PORT=5000
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built for Vibe Commerce technical screening
- Modern UI inspired by contemporary e-commerce platforms
- Icons provided by Font Awesome
- Typography by Google Fonts

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   - Ensure MongoDB is running on `mongodb://localhost:27017/ecommerce` or update the connection string in `backend/.env`.

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend**:
   ```bash
   cd backend
   npm start
   ```
   The backend server will run on `http://localhost:5000`.

2. **Start the Frontend**:
   ```bash
   cd frontend
   npm start
   ```
   The React app will run on `http://localhost:3000`.

3. **Access the Application**:
   Open your browser and navigate to `http://localhost:3000`.

### Testing the App

- Browse products on the main page.
- Add items to the cart.
- View and manage cart contents.
- Proceed to checkout and submit the form.
- View the receipt modal.

## Project Structure

```
/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── CartItem.js
│   │   └── Checkout.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Products.js
│   │   │   ├── Cart.js
│   │   │   └── Checkout.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── README.md
└── TODO.md
```

## Bonus Features

- **DB Persistence**: Cart items and checkout history are persisted in MongoDB.
- **Error Handling**: Basic error handling implemented in API calls.
- **Responsive Design**: The app is responsive and works on mobile devices.

## Demo Video

[Link to demo video on Loom/YouTube]

## Deployment

This app is designed to be deployed to GitHub. Ensure all dependencies are included and the MongoDB connection is configured for production.

## Contributing

Feel free to fork and contribute to this project.

## License

This project is for educational purposes.
