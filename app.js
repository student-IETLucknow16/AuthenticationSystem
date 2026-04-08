require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", require("./routes/auth.routes"));

app.get("/protected", 
  require("./middlewares/auth.middleware").protect,
  (req, res) => {
    res.json({ message: "Protected route accessed" });
  }
);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);