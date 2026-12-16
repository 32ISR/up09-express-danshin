const express = require("express")
const taskRouter = require("./routes/tasks.js")

const app = express()

app.use(express.json())

app.use((req, res, next) => {
    const startedAt = new Date().toISOString()

    res.on("finish", () => {
        console.log(`${startedAt} | ${req.method} ${req.originalUrl}`)
    })

    next()
})

app.get("/", (req, res) => {
    res.status(200).json({ message: "Service is healthy" })
})

app.use("/api/tasks", taskRouter)

app.use((req, res) => {
    res.status(404).json({ error: `Маршрут ${req.originalUrl} не был найден` })
})

module.exports = app