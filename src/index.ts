import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import userRoutes from './routes/userRoutes';

import swaggerUi from 'swagger-ui-express';
import { specs } from './swagger';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/users', userRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
