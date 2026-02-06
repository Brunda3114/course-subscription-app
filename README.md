# Course Subscription Application (Black Friday Edition)

A full-stack web application where users can sign up, view courses, and subscribe based on whether a course is free or paid. Built with the MERN stack (MongoDB, Express, React, Node.js).

## 🎉 Black Friday Special

Use promo code **BFSALE25** for **50% OFF** on all paid courses!

## 📋 Features

### Authentication
- ✅ User signup and login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes for authenticated users

### Courses
- ✅ Browse all available courses
- ✅ View detailed course information
- ✅ Filter between free and paid courses
- ✅ Beautiful course cards with thumbnails

### Subscription Logic
- ✅ **Free Courses**: Instant subscription (no promo code required)
- ✅ **Paid Courses**: Requires promo code BFSALE25 for 50% discount
- ✅ Mock payment system (no real payments)
- ✅ Prevents duplicate subscriptions

### User Dashboard
- ✅ View all subscribed courses
- ✅ See subscription date and price paid
- ✅ Responsive design

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **TailwindCSS** - Styling
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
course-subscription-app/
├── backend/                 # Backend API
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── server.js           # Express server
│   ├── seed.js             # Database seeding script
│   └── package.json
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (auth)
│   │   ├── utils/          # API utilities
│   │   └── App.jsx         # Main app component
│   ├── index.html
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Either:
  - Local installation, OR
  - MongoDB Atlas (cloud database) - [Get free account](https://www.mongodb.com/cloud/atlas)

### Installation

1. **Clone or Download the Repository**
   ```bash
   # If you have the zip file, extract it
   # Or if using Git:
   git clone <your-repo-url>
   cd course-subscription-app
   ```

2. **Set Up Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   ```bash
   # Create .env file from template
   cp .env.example .env
   
   # Edit .env and add your MongoDB connection string
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/course-subscription
   
   # For MongoDB Atlas (recommended for deployment):
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

4. **Seed the Database (Add Dummy Data)**
   ```bash
   npm run seed
   ```
   
   This will create:
   - 3 dummy users (credentials shown in console)
   - 6 courses (2 free, 4 paid)
   - 2 sample subscriptions

5. **Start Backend Server**
   ```bash
   npm start
   # Server runs on http://localhost:5000
   ```

6. **Set Up Frontend** (Open new terminal)
   ```bash
   cd frontend
   npm install
   ```

7. **Start Frontend Development Server**
   ```bash
   npm run dev
   # App runs on http://localhost:3000
   ```

8. **Open Your Browser**
   - Navigate to `http://localhost:3000`
   - You should see the CourseHub homepage!

## 👤 Demo Credentials

After running `npm run seed`, you can login with:

| Email | Password | Has Subscriptions |
|-------|----------|-------------------|
| john@example.com | password123 | Yes (2 courses) |
| jane@example.com | password123 | No |
| bob@example.com | password123 | No |

## 🎯 How to Use

1. **Sign Up / Login**
   - Create a new account or use demo credentials
   - You'll be redirected to the home page

2. **Browse Courses**
   - View all available courses on the home page
   - Click on any course to see details

3. **Subscribe to a Course**
   - **Free Course**: Click "Subscribe Now" directly
   - **Paid Course**: 
     - Enter promo code: `BFSALE25`
     - Click "Apply Promo Code"
     - Click "Subscribe Now"

4. **View Your Courses**
   - Click "My Courses" in the navigation
   - See all courses you've subscribed to

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to Render.

## 🔗 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Courses
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get single course by ID

### Subscriptions
- `POST /subscribe` - Subscribe to a course (requires auth)
- `GET /subscribe/my-courses` - Get user's subscribed courses (requires auth)

## 🧪 Testing the Application

### Test Free Course Subscription
1. Login with any account
2. Click on a FREE course (e.g., "Introduction to Web Development")
3. Click "Subscribe Now"
4. Check "My Courses" to see it added

### Test Paid Course Subscription
1. Login with any account
2. Click on a PAID course (e.g., "React Masterclass 2024")
3. Enter promo code: `BFSALE25`
4. Click "Apply Promo Code" (price should show 50% off)
5. Click "Subscribe Now"
6. Check "My Courses" to see it added with discounted price

### Test Duplicate Subscription Prevention
1. Try subscribing to the same course twice
2. You should get an error message

## 🎨 Customization

### Change Promo Code
Edit `backend/.env`:
```
PROMO_CODE=YOURNEWCODE
PROMO_DISCOUNT=50
```

### Add More Courses
Edit `backend/seed.js` and add to the `courses` array, then run:
```bash
npm run seed
```

### Change Color Theme
Edit `frontend/tailwind.config.js` and modify the `primary` color values.

## 📝 Assignment Submission Checklist

- ✅ Full-stack application (React + Node.js + MongoDB)
- ✅ Authentication with JWT
- ✅ Signup/Login pages
- ✅ Home page with course listing
- ✅ Course detail page
- ✅ My Courses page (protected route)
- ✅ Free course subscription logic
- ✅ Paid course subscription with promo code (BFSALE25 = 50% off)
- ✅ TailwindCSS styling
- ✅ Responsive design
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling
- ✅ README with setup instructions
- ✅ Seed script with dummy data
- ✅ Deployment guide
- ✅ .env.example files

## 🐛 Troubleshooting

### Backend won't start
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify .env file has correct MONGODB_URI

### Frontend won't start
- Make sure backend is running first
- Check if port 3000 is available
- Try deleting `node_modules` and running `npm install` again

### Can't login
- Make sure you ran `npm run seed` in the backend
- Check browser console for errors
- Verify backend is running on port 5000

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as part of a web development assignment.

---

**Happy Learning! 🚀**
