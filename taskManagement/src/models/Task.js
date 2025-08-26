const { v4: uuidv4 } = require("uuid"); 
class task {
    constructor(title, description){
        this.taskId = uuidv4;
        this.title = title;
        this.description = description;
        this.createdAt = new Date().toISOString();
        this.updatedAt = new Date().toISOString();

    }

    static validate(tastData){
        const error = [];
        if(!taskData.title || taskData.title.trim().length === 0){
            error.push("title required");
        }
        return{
            isValid: error.length === 0,
            error: errors,
        };

    }

    update(newData){
        Object.keys(newData).forEach((key) => {
            if (key !== "id" && key !== "createdAt" && this.hasOwnProperty(key)){
                this[key] = newData[key];
            }
        });
        this.updatedAt = new Date().toISOString();
    }
}
module.exports = task;