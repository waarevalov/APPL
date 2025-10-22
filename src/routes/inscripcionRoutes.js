const express = require('express');
const router = express.Router();
const Inscripcion = require('../models/Inscripcion');

// ➕ Crear inscripción
router.post('/', async (req, res) => {
  try {
    const { name, document, phone, emergency } = req.body;
    const inscripcion = await Inscripcion.create({ name, document, phone, emergency });
    res.status(201).json(inscripcion);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear inscripción', details: error });
  }
});

// 📋 Consultar todas las inscripciones
router.get('/', async (req, res) => {
  try {
    const inscripciones = await Inscripcion.findAll();
    res.json(inscripciones);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener inscripciones' });
  }
});

// ✏️ Actualizar inscripción por ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, document, phone, emergency } = req.body;

    const inscripcion = await Inscripcion.findByPk(id);
    if (!inscripcion) return res.status(404).json({ error: 'Inscripción no encontrada' });

    await inscripcion.update({ name, document, phone, emergency });
    res.json(inscripcion);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar inscripción' });
  }
});

// ❌ Eliminar inscripción por ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const inscripcion = await Inscripcion.findByPk(id);
    if (!inscripcion) return res.status(404).json({ error: 'Inscripción no encontrada' });

    await inscripcion.destroy();
    res.json({ message: 'Inscripción eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar inscripción' });
  }
});

module.exports = router;
