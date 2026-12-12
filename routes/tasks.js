const express = require('express')

const router = express.Router()

let tasks = []

router.get("/", (req,res) => {
    res.status(200).json(tasks)
})

router.post("/", (req, res) => {
    const {title,description,urgent } = req.body

    if (String.toString(title).trim().length <= 5) {
        return res.status(401).json({
            error: `'title' обязательное поле, мин. 5 символов`,
        })
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        description: description?.trim() || undefined,
        urgent,
    }

    tasks.push(newTask)

    res.status(201).json(newTask)
})

router.delete("/:id", (req, res) => {
    const {id} = req.params
    
    const task = tasks.find(el => el.id === Number(id))

    if (!task) return res.status(404).json({error: "Задача не найдена"})

    tasks.filter(el => el.id !== Number(id))

    res.status(204).end()
}) 

module.exports = router