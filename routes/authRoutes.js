import express from 'express';
import multer from 'multer';
import {
    getHome,
    getLogin,
    getProfile,
    getRegister,
    loginUser,
    registerUser
} from '../controller/authController.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/uploads');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

router.get('/', getHome);
router.get('/register', getRegister);
router.get('/login', getLogin);
router.get('/profile/:id', getProfile);
router.get('/logout', (req, res) => {
    res.redirect('/home');
});
router.post('/register', upload.single('file'), registerUser);
router.post('/login', loginUser);

export default router;