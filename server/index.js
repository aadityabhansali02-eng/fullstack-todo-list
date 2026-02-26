import express from "express"
import cors from "cors"
import db from "./connection.js"
const port = 3000
const app = express()
import userouter from "./routes/index.js"

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use("/", userouter)





app.listen(port, () => {
    console.log("server is up and running at port number: " + port)
})