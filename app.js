const express = require("express");
const app = express();
require("dotenv").config();

const bodyParser = require("body-parser")

const port = process.env.PORT || 8000;
const db   = require("./mongodb/connection")

const AuthRoute = require("./routes/AuthRoute")
const ProductRoutes = require("./routes/ProductRoutes");
const OrderRoutes   = require("./routes/Order")
const authMiddleware = require("./routes/AuthMiddleware")

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api",AuthRoute)

app.use("/api",authMiddleware,ProductRoutes)
app.use("/api",authMiddleware,OrderRoutes)


app.listen(port,()=>{
    db()
    console.log(`Server running on port ${port} `)
})

