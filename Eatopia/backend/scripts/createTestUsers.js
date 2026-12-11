// backend/scripts/createTestUsers.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

async function createTestUsers() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eatopia');
        
        // Clear existing users (optional)
        // await User.deleteMany({});
        
        const users = [
            {
                name: 'System Admin',
                email: 'admin@eatopia.com',
                password: 'admin123',
                role: 'admin'
            },
            {
                name: 'College Admin',
                email: 'college@eatopia.com',
                password: 'college123',
                role: 'college',
                collegeId: 'COL001'
            },
            {
                name: 'Test Customer',
                email: 'customer@eatopia.com',
                password: 'customer123',
                role: 'customer'
            }
        ];

        for (let userData of users) {
            const existingUser = await User.findOne({ email: userData.email });
            if (!existingUser) {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(userData.password, salt);
                
                const user = new User({
                    ...userData,
                    password: hashedPassword
                });
                
                await user.save();
                console.log(`Created user: ${userData.email}`);
            } else {
                console.log(`User already exists: ${userData.email}`);
            }
        }
        
        console.log('Test users created successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error creating test users:', error);
        process.exit(1);
    }
}

createTestUsers();