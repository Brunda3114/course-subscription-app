# Deployment Guide - Render.com

This guide walks you through deploying both the backend and frontend to Render.com.

## 📋 Prerequisites

1. **GitHub Account** - [Sign up here](https://github.com)
2. **Render Account** - [Sign up here](https://render.com)
3. **MongoDB Atlas Account** - [Sign up here](https://www.mongodb.com/cloud/atlas)

---

## Part 1: Set Up MongoDB Atlas (Database)

### Step 1: Create a Free MongoDB Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or login
3. Click **"Build a Database"**
4. Choose **"M0 FREE"** tier
5. Select a cloud provider and region (choose closest to you)
6. Click **"Create Cluster"**

### Step 2: Create Database User

1. Click **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Set username and password (save these!)
5. Set privileges to **"Read and write to any database"**
6. Click **"Add User"**

### Step 3: Allow Network Access

1. Click **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for Render deployment)
4. Click **"Confirm"**

### Step 4: Get Connection String

1. Click **"Database"** in left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` and `<password>` with your database user credentials
6. **Save this connection string** - you'll need it for Render!

---

## Part 2: Push Code to GitHub

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click **"New Repository"**
3. Name it: `course-subscription-app`
4. Keep it **Public** or **Private** (your choice)
5. **DO NOT** initialize with README (we already have one)
6. Click **"Create Repository"**

### Step 2: Push Your Code

Open terminal in your project folder:

```bash
# Initialize git repository
cd course-subscription-app
git init

# Create .gitignore in root
echo "node_modules/
.env
dist/
.DS_Store" > .gitignore

# Add all files
git add .

# Commit
git commit -m "Initial commit - Course Subscription App"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/course-subscription-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Part 3: Deploy Backend to Render

### Step 1: Create Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect a repository"** and authorize GitHub
4. Select your `course-subscription-app` repository

### Step 2: Configure Backend Service

Fill in the following:

| Field | Value |
|-------|-------|
| **Name** | `course-subscription-backend` |
| **Region** | Choose closest to you |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |

### Step 3: Add Environment Variables

Scroll down to **"Environment Variables"** and add:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Any random string (e.g., `my_super_secret_jwt_key_12345`) |
| `PROMO_CODE` | `BFSALE25` |
| `PROMO_DISCOUNT` | `50` |
| `NODE_ENV` | `production` |

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Wait 5-10 minutes for deployment
3. Once deployed, you'll see a URL like: `https://course-subscription-backend.onrender.com`
4. **Save this URL** - you'll need it for the frontend!

### Step 5: Seed the Database

After deployment, you need to run the seed script:

1. In Render dashboard, go to your backend service
2. Click **"Shell"** tab
3. Run:
   ```bash
   npm run seed
   ```
4. This will populate your database with dummy data

---

## Part 4: Deploy Frontend to Render

### Step 1: Create Static Site

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Static Site"**
3. Select your `course-subscription-app` repository

### Step 2: Configure Frontend Service

Fill in the following:

| Field | Value |
|-------|-------|
| **Name** | `course-subscription-frontend` |
| **Branch** | `main` |
| **Root Directory** | `frontend` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |

### Step 3: Add Environment Variables

Add the following environment variable:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | Your backend URL (e.g., `https://course-subscription-backend.onrender.com`) |

**Important**: Make sure there's NO trailing slash!

### Step 4: Deploy

1. Click **"Create Static Site"**
2. Wait 5-10 minutes for deployment
3. Once deployed, you'll see a URL like: `https://course-subscription-frontend.onrender.com`
4. **This is your live application!**

---

## Part 5: Update Frontend API Configuration

After deploying, you need to ensure the frontend knows where the backend is:

### Option A: Using Environment Variable (Already done in Step 3 above)
The `VITE_API_URL` environment variable tells the frontend where to find the backend.

### Option B: Manual Update (if env variable doesn't work)
Edit `frontend/src/utils/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://course-subscription-backend.onrender.com';
```

Then redeploy the frontend.

---

## 🎯 Testing Your Deployed Application

1. Visit your frontend URL: `https://course-subscription-frontend.onrender.com`
2. Click **"Sign Up"** and create an account
3. Or use demo credentials:
   - Email: `john@example.com`
   - Password: `password123`
4. Browse courses and subscribe!

---

## 🔧 Troubleshooting

### Backend deployment fails
- Check build logs in Render dashboard
- Verify all environment variables are set
- Make sure `package.json` has correct start command

### Frontend can't connect to backend
- Check that `VITE_API_URL` is set correctly
- Verify backend URL has no trailing slash
- Check browser console for CORS errors

### Database connection fails
- Verify MongoDB Atlas connection string is correct
- Check that you replaced `<username>` and `<password>`
- Ensure Network Access allows "0.0.0.0/0"

### Free tier limitations
- Render free tier spins down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- This is normal for free tier!

---

## 🔄 Updating Your Deployment

When you make changes:

```bash
# Make your changes
# Commit and push to GitHub
git add .
git commit -m "Your update message"
git push

# Render will automatically redeploy!
```

---

## 📸 Screenshots for Submission

Take screenshots of:
1. Home page showing courses
2. Course detail page with promo code
3. My Courses page showing subscriptions
4. Login/Signup pages

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created with password
- [ ] Network access configured (0.0.0.0/0)
- [ ] Connection string obtained
- [ ] Code pushed to GitHub
- [ ] Backend deployed to Render
- [ ] Backend environment variables set
- [ ] Database seeded via Render shell
- [ ] Frontend deployed to Render
- [ ] Frontend VITE_API_URL set to backend URL
- [ ] Application tested and working live

---

## 🌐 Your Live URLs

After deployment, fill in:

- **Backend API**: `https://course-subscription-backend.onrender.com`
- **Frontend App**: `https://course-subscription-frontend.onrender.com`
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/course-subscription-app`

---

**Congratulations! Your application is now live! 🎉**
