import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 9002;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    throw new Error('MONGO_URI is not defined. Check your .env file.');
}

mongoose.connect(MONGO_URI)
    .then(() => console.log("MongoDB is connected"))
    .catch((error) => console.log(error));

app.use('/', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});