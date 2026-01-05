import express from "express";
import 'dotenv/config'
import usersRoute from "./routes/userRoute.js";
import "./database/connection.js";
import cookieParser from "cookie-parser";
import errorMiddleware from "./middleware/errorMiddleware.js";


const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/user", usersRoute);

app.use(errorMiddleware);

app.listen(3000, (err) => {
  console.log(`server running successfully at - http://www.localhost:3000`);
});;