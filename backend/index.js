import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./database/db.js";

dotenv.config();

const port = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
     res.send("Hello World!");
}
);

connectDB().then(() => {
     app.listen(port, () => {
          console.log(`Server is running on port ${port}`);
     });
});
