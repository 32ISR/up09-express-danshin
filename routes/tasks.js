const express = require('express')

const router = express.Router()

let tasks = []

router.get('/', (req, res) => {
    res.status(200).json(tasks)
})

router.post('/', (req, res) => {
    const { title, description, urgent, completed } = req.body

    if (!title || String(title).trim().length < 5) {
        return res.status(400).json({
            error: "'title' обязательное поле, мин. 5 символов"
        })
    }

    const newTask = {
        id: Date.now(),
        title: String(title).trim(),
        description: description ? String(description).trim() : '',
        urgent: Boolean(urgent),
        completed: Boolean(completed)
    }

    tasks.push(newTask)

    res.status(201).json(newTask)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    const task = tasks.find(el => el.id === id)

    if (!task) {
        return res.status(404).json({ error: 'Задача не найдена' })
    }

    res.status(200).json(task)
})

router.patch('/:id', (req, res) => {
    const id = Number(req.params.id)
    const taskIndex = tasks.findIndex(el => el.id === id)

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Задача не найдена' })
    }

    const updates = { ...req.body }
    delete updates.id

    if (updates.title !== undefined) {
        if (String(updates.title).trim().length < 5) {
            return res.status(400).json({
                error: "'title' должно содержать мин. 5 символов"
            })
        }
        updates.title = String(updates.title).trim()
    }

    if (updates.description !== undefined) {
        updates.description = String(updates.description).trim()
    }

    tasks[taskIndex] = { ...tasks[taskIndex], ...updates }

    res.status(200).json(tasks[taskIndex])
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    const task = tasks.find(el => el.id === id)

    if (!task) {
        return res.status(404).json({ error: 'Задача не найдена' })
    }

    tasks = tasks.filter(el => el.id !== id)

    res.status(204).end()
})

module.exports = router