import express from "express"
import pg from "pg"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const port = 3000
const app = express()
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get("/", async (req, res) => {
    const response = await db.query("SELECT * FROM todo")
    res.json(response.rows)
})

app.post("/insert", async (req, res) => {
    const data = req.body.values
    const response = await db.query("INSERT INTO todo (content) VALUES($1) RETURNING *", [data])
    res.json(response.rows[0])
})

app.delete("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id
        await db.query("DELETE FROM todo WHERE id=$1", [id])
        res.json("success")
    } catch (err) {
        res.json("failure")
    }
})

app.listen(port, () => {
    console.log("server is up and running at port number: " + port)
})