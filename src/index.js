import dotenv from 'dotenv'
dotenv.config()

const app = express();
import express from 'express';
import { connectDB } from './db/db.js';
import router from './routes/auth.route.js';
import cors from 'cors';

app.use(cors());


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(router);



const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;

connectDB(DB_URL).then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error('Database connection failed:', error.message);

});

