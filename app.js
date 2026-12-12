const express = require("express")
const taskRouter = require("./routes/tasks.js")

const app = express()

app.use(express.json())

app.get("/api", (req, res) => {
    res.status(200).json({message: "Service is healthy"})
})

app.use("/api/tasks", taskRouter)

app.use((req, res) => {
    res.status(404).json({error: `Маршрут ${req.originalURL} не был найден`})
})

module.exports = app