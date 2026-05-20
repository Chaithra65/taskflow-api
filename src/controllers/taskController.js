let tasks = [];
let currentId = 1;

const findTaskIndex = (id) => {
    return tasks.findIndex((task) => task.id === id);
};

export const getAllTasks = (req, res) => {
    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
};

export const getSingleTask = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            error: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
};

export const createTask = (req, res) => {
    const { text } = req.body;

    if (!text || text.trim() === "") {
        return res.status(400).json({
            success: false,
            error: "Task text is required"
        });
    }

    const newTask = {
        id: currentId++,
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: newTask
    });
};

export const updateTask = (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = findTaskIndex(id);

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            error: "Task not found"
        });
    }

    const { text, completed } = req.body;

    tasks[taskIndex] = {
        ...tasks[taskIndex],
        text: text || tasks[taskIndex].text,
        completed: completed !== undefined
            ? completed
            : tasks[taskIndex].completed
    };

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: tasks[taskIndex]
    });
};

export const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const initialLength = tasks.length;

    tasks = tasks.filter((task) => task.id !== id);

    if (tasks.length === initialLength) {
        return res.status(404).json({
            success: false,
            error: "Task not found"
        });
    }

    res.status(204).send();
};