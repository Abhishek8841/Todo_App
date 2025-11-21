const mongoose = require("mongoose");
require("dotenv").config();
const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
        .then(() => { console.log("DB is connected") })
        .catch((e) => { console.log(e); console.log("error while connecting to the DB"); process.exit(1); })
}
module.exports = dbConnect;