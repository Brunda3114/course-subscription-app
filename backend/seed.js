const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Course = require('./models/Course');
const Subscription = require('./models/Subscription');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Dummy Users Data
const users = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123' // Will be hashed automatically
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123'
  },
  {
    name: 'Bob Wilson',
    email: 'bob@example.com',
    password: 'password123'
  }
];

// Dummy Courses Data (Mix of free and paid courses)
const courses = [
  {
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript. Perfect for beginners who want to start their web development journey. Build your first website from scratch!',
    price: 0, // FREE
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80'
  },
  {
    title: 'React Masterclass 2024',
    description: 'Master React from basics to advanced concepts including hooks, context API, Redux, and Next.js. Build 5 real-world projects and become job-ready.',
    price: 4999, // PAID (₹49.99 or $49.99)
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80'
  },
  {
    title: 'Python for Data Science',
    description: 'Dive into data analysis with Python. Learn pandas, NumPy, matplotlib, and machine learning basics. Includes hands-on projects with real datasets.',
    price: 5999, // PAID
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80'
  },
  {
    title: 'Git & GitHub Essentials',
    description: 'Master version control with Git and GitHub. Learn branching, merging, pull requests, and collaborative workflows. Essential for every developer.',
    price: 0, // FREE
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80'
  },
  {
    title: 'Full-Stack JavaScript Development',
    description: 'Build complete web applications using MongoDB, Express, React, and Node.js (MERN Stack). Deploy your projects to production.',
    price: 7999, // PAID
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80'
  },
  {
    title: 'UI/UX Design Fundamentals',
    description: 'Learn design principles, wireframing, prototyping with Figma, and user research. Create beautiful and intuitive user interfaces.',
    price: 3999, // PAID
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80'
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Subscription.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert users
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Insert courses
    const createdCourses = await Course.insertMany(courses);
    console.log(`✅ Created ${createdCourses.length} courses`);

    // Create some sample subscriptions (first user subscribes to first 2 courses)
    const sampleSubscriptions = [
      {
        userId: createdUsers[0]._id,
        courseId: createdCourses[0]._id,
        pricePaid: 0 // Free course
      },
      {
        userId: createdUsers[0]._id,
        courseId: createdCourses[1]._id,
        pricePaid: 2499.5 // Paid with 50% discount (BFSALE25)
      }
    ];

    await Subscription.insertMany(sampleSubscriptions);
    console.log(`✅ Created ${sampleSubscriptions.length} sample subscriptions`);

    console.log('\n📋 DUMMY USER CREDENTIALS (for testing):');
    console.log('=========================================');
    users.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}`);
      console.log(`   Password: ${user.password}`);
      console.log('');
    });

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

// Run the seed function
connectDB().then(() => {
  seedDatabase();
});
