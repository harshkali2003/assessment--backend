require("./config/db")
const express = require("express")
const cors = require("cors")
require("dotenv").config()
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express()

app.use(express.json())
app.use(cors({
    origin : "*",
    methods : ["GET" , "POST" , "PUT" , "PATCH" , "DELETE"],
    allowedHeaders : ["Content-Type" , "Authorization"],
    credentials : true
}))

const users = require("./routes/user")
const tasks = require("./routes/task")
const admin = require("./admin/route")

app.use("/" , users)
app.use("/task" , tasks)
app.use("/admin" , admin)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT
app.listen(PORT , ()=>{
    console.log(`server is running on ${PORT}`);
})