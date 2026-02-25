import express from "express";
import cors from 'cors';
import { config } from "dotenv";
import helmet from "helmet";
import compression from "compression";
import bcrypt from "bcryptjs";
import {json,urlencoded} from "express";
import routes from "./routes/index.js";
import db from "./config/db/index.js";

config();

const app = express();

app.use(helmet());
app.use(compression());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cors());
app.use(routes);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`)
});

// Test database connection
db.one('SELECT 1')
  .then(() => console.log('Database connection successful'))
  .catch(err => console.error('Database connection failed:', err));