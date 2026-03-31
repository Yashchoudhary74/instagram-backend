import {User} from '../models/user.model.js';
export const register = async (req, res) => {
    try {
        const { username, password } = req.body;
 console.log('Received registration data:', { username, password }); // Debug log
        // Validate input
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        // Create new user
        const newUser = new User({
            username,
            password
        });

        // Save user to database
        await newUser.save();

        res.status(201).json({ 
            message: 'User registered successfully',
            user: { id: newUser._id, username: newUser.username }
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};