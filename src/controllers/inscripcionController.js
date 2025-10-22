const Inscripcion = require('../models/Inscripcion');

// Crear una nueva inscripción
exports.createInscripcion = async (req, res) => {
  try {
    const { name, document, phone, emergency } = req.body;

    if (!name || !document || !phone || !emergency) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
    }

    const nueva = await Inscripcion.create({ name, document, phone, emergency });
    res.status(201).json({ message: 'Inscripción registrada con éxito.', data: nueva });

  } catch (error) {
    console.error('Error al registrar inscripción:', error);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Listar todas las inscripciones
exports.getInscripciones = async (req, res) => {
  try {
    const inscripciones = await Inscripcion.findAll();
    res.status(200).json(inscripciones);
  } catch (error) {
    console.error('Error al obtener inscripciones:', error);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};
