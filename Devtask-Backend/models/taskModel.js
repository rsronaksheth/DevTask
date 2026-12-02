const { Schema, model } = require("mongoose");

const TaskSchema = new Schema({
    title: {
        type: String,
        required: true,
        maxlength: 50
    },
    description :{
        type:String,
        required : true,
    },
    subtasks: [
        {
            title :{
                type : String,
                required: true
            },
            completed:{
                type:Boolean,
                default:false
            }
        }
    ],
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

TaskSchema.index({ user: 1 });

const TaskModel = model("Task", TaskSchema)
module.exports = TaskModel