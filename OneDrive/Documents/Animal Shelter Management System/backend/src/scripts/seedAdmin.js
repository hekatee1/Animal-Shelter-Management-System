const mongoose = require('mongoose');
const User = require('../models/User');
const Admin = require('../models/Admin');
const connectDatabase = require('../config/db');

const seedAdmin = async () => {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB');

    const adminEmail = 'admin@example.com';
    const adminPassword = 'admin123';
    const adminName = 'Admin User';

    // Check if admin user already exists
    let adminUser = await User.findOne({ email: adminEmail });
    
    if (adminUser) {
      console.log('Admin user already exists. Updating to ensure admin role and password...');
      adminUser.role = 'admin';
      adminUser.password = adminPassword; // This will be hashed by the pre-save hook
      await adminUser.save();
    } else {
      // Create admin user
      adminUser = await User.create({
        fullName: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log('Admin user created successfully');
    }

    // Create or update Admin record
    const adminRecord = await Admin.findOneAndUpdate(
      { user: adminUser._id },
      {
        user: adminUser._id,
        title: 'System Administrator',
        isSuperAdmin: true,
      },
      { new: true, upsert: true }
    );

    console.log('Admin record created/updated successfully');
    console.log('\n=== Admin Credentials ===');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();

