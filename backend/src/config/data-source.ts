import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();

import { User } from "../entities/User.entity";
import { Order } from "../entities/Order.entity";
import { OrderItems } from "../entities/OrderItems.entity";
import { Entry } from "../entities/Entry.entity";
import { Store } from "../entities/Store.entity";
import { Product } from "../entities/Product.entity";


export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: false,

    entities: [User,Order,OrderItems,Entry,Store,Product],
});

