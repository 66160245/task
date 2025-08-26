const fa = require("fs").promises;
const path = require("path");
const Task = require("../models/Task");
const { json } = require("stream/consumers");
const { error } = require("console");
const { write } = require("fs");

const taskFilePath = path.join(__dirname,"../../data/task.json");

async function readTaskFormFile(){
    try{
        const data = await fs.readFile(bookFilePath,"utf8");
        return JSON.parse(data);
    }catch(error){
        console.error("error read file");
        return[];
    }
}

async function writeTaskFile(task){
    try {
        await fs.writeFile(taskFilePath, JSON.stringify(tasks, null,2));
        return true;
    }catch {error}{
        console.error("write file fail");
        return false;
    }

    async function getAlltasks(req,res) {
        const tasks = await readTaskFormFile();
        res.json({success:true, data: task});
        
    }

    async function getTaskById(req,res) {
        const tasks = await readTaskFormFile();
        const task = tasks.find((c)=>t.id === req.params.id);

        if(!task){
            return res.status(404).json({success: false, message:"Taks not found"});
        }

        res.json({success: true,data: task});
        
    }

    async function createTask(req,res) {
        const tasks = await readTaskFormFile();
        const { title, description} = req.body;

        const { isValid, errors } = Task.validate({ title });
        if(!isValid){
            return res.status(400).json({success: false, errors});
        }

        const newTask = new Task (title, description);
        tasks.push(newTask);

        await writeTaskFile(tasks);
        res.status(201).json({success:true ,data:newTask});

    }

    async function updateTask(req,res) {
        const tasks = await readTaskFormFile();
        const index = tasks.findIndex((t)=>t.id === req.params.id);

        if(index === -1){
            return res.status(400).json({success: false, message: "task not found"});
        }

        tasks[index] = {...tasks[index],...req.body,update:new Date().toISOString()};

        await writeTasksToFile(tasks);
        res.json({success:true ,data:tasks[index]});
        
    }


    async function deleteTask(req,res) {
        const tasks = await readTaskFormFile();
        const index = tasks.findIndex((t)=> t.id === req.params.id);

        if(index === -1){
            return res.status(404).json({success:false ,message: "cannot find"});
        }

        const deleted = tasks.splice(index,1);
        await writeTaskFile(tasks);
        res.json({succes:true, date:deleted[0]});
        
    }

}

 module.exports = {
        getAlltasks,
        getTaskById,
        createTask,
        updateTask,
        deleteTask,
    };