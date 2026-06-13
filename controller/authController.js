import { User } from '../models/userModel.js';

export const getHome = (req, res) => {
    res.render('home');
};

export const getRegister = (req, res) => {
    res.render('register');
};

export const getLogin = (req, res) => {
    res.render('login');
};

export const registerUser = async (req, res) => {
    try {
        const file = req.file ? `/uploads/${req.file.filename}` : null;
        const { name, email, password } = req.body;

        const newUser = new User({
            name,
            email,
            password,
            image: file
        });

        await newUser.save();

        return res.render('login');
    } catch (error) {
        console.log(error);
        res.send('Error registering user ❌');
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.render('login', { msg: 'user not found' });
        }

        if (user.password !== password) {
            return res.render('login', { msg: 'invalid password' });
        }

        return res.redirect(`/profile/${user._id}`);
    } catch (error) {
        res.send('error accured');
    }
};

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        return res.render('profile', { user });
    } catch (error) {
        res.send('error accured');
    }
};