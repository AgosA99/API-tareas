const mongoose = require("mongoose");

//Definir el esquema de tareas
const tareaSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: true,
        },
        descripcion: {
            type: String,
        },
        estado: {
            type: String,
            enum:['pendiente', 'completada'], 
            default: 'pendiente',
        },
        prioridad: { 
            type: String, 
            enum: ['baja', 'media', 'alta'], 
            default: 'media',
        },
        fecha_limite: {
            type: Date,
        }
    },
    {
        timestamps: true, 
    }
);

const ModelTarea = mongoose.model("tareas", tareaSchema);
module.exports = ModelTarea;