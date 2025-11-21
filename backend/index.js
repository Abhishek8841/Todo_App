const express = require("express")
const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());
require("dotenv").config();
const dbConnect = require("./config/database");
dbConnect();

const router = require("./routes/routesTodo");
const PORT = process.env.PORT || 3000;
app.use("/api/v1", router);

app.listen(PORT, () => {
    console.log("Server is connected successfully at port = ", PORT)
})

app.use(function (error, req, res, next) {
    console.log("oops", error);
    return res.json({ message: error })
})