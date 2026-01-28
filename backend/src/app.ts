import express, { Request, Response } from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { authRoutes } from "./routes/authRoutes.routes";
import { productRoute } from "./routes/productRoute.routes";
import { storeRoute } from "./routes/storeRoutes.routes";
import cors from 'cors';


const app = express();
app.use(express.json());

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express");
});

app.use("/auth",authRoutes)
app.use("/product",productRoute)
app.use("/store",storeRoute)

app.use(errorHandler);

export default app;
