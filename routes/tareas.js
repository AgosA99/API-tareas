const express = require("express");
const router = express.Router();
const ModelTarea = require("../models/tareamodel");

// GET - Mostrar todas las tareas
router.get("/tareas", async (req, res) => {
    try {
        const tareas = await ModelTarea.find();
        res.status(200).send(tareas);
    } catch (error) {
        res.status(500).send({mensaje: "Error al obtener las tareas", error});
    }
});

//Mostrar tarea por ID
router.get("/tareas/:id", async (req, res) => {
    try {
        const tarea = await ModelTarea.findById(req.params.id);

        if (!tarea) {
            return res.status(404).send({mensaje: "Tarea no encontrada"});
        }

        res.status(200).send(tarea);

    } catch (error) {
        res.status(500).send({mensaje: "Error al obtener la tarea", error});
    }
});

//POST - Crear nueva tarea
router.post("/tareas", async (req, res) => {
    const body = req.body;
    try {
        const nuevaTarea = await ModelTarea.create(body);
        res.status(201).send(nuevaTarea);
    } catch (error) {
        res.status(400).send(error);
    }
});

//PUT - Actualizar tarea por ID
router.put("/tareas/:id", async (req, res) => {
    try {
        const tareaActualizada = await ModelTarea.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});

        if (!tareaActualizada){
            return res.status(404).send({mensaje: "Tarea no encontrada"});
        }

        res.status(200).send(tareaActualizada);

    } catch (error) {
        res.status(400).send({mensaje: "Error al actualizar la tarea", error});
    }
});

//DELETE - Eliminar tarea por ID
router.delete("/tareas/:id", async (req, res) => {
    try {
        const tareaEliminada = await ModelTarea.findByIdAndDelete(req.params.id);

        if (!tareaEliminada) {
            return res.status(404).send({mensaje: "Tarea no encontrada"});
        }

        res.status(200).send({mensaje: "Tarea eliminada correctamente"});

    } catch (error) {
        res.status(500).send({mensaje: "Error al eliminar la tarea", error});
    }
});


// ENDPOINT DE NEGOCIO

//Marcar tarea como completada
router.put("/tareas/:id/completar", async (req, res) => {
    try {
        const tarea = await ModelTarea.findById(req.params.id);

        if(!tarea) {
            return res.status(404).send({mensaje: "Tarea no encontrada"});
        }

        tarea.estado = "completada";
        await tarea.save();

        res.status(200).send(tarea);

    } catch (error) {
        res.status(500).send({mensaje: "Error al completar la tarea", error});
    }
});


module.exports = router;