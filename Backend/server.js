const express = require("express")
require("colors")
const dotenv = require("dotenv")
dotenv.config()
const cors = require("cors")

const connectdb = require("./config/config.js")

const morgan = require("morgan")
connectdb()
const app = express()
//middleware
app.use(express.json())
app.use(morgan("dev"))
app.use(cors());

//methods
app.use('/api/pizzas', require("./Routes/pizzaRoute.js"))
app.use('/api/users', require('./Routes/userRoutes.js'))
app.use('/api/orders',require("./Routes/orderRoutes.js"))
app.get('/', (req, res) => {
    res.send("server is ready");
})

// listen 
Port = process.env.PORT || 8080
app.listen(Port, () => {
    console.log(`server is listining in ${Port}`)
})