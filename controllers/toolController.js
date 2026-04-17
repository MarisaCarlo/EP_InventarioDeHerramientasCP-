const toolService = require('../services/toolService');
const validator = require('validator');

exports.getTools = (req, res) => {
    res.json(toolService.getAll());
};

exports.createTool = (req, res) => {
    let { name, quantity } = req.body;

    if (!name || !quantity) {
        return res.status(400).json({ error: 'Datos inválidos' });
    }

    name = validator.escape(name);
    quantity = parseInt(quantity);

    if (!validator.isInt(quantity.toString(), { min: 1 })) {
        return res.status(400).json({ error: 'Cantidad inválida' });
    }

    const tool = toolService.create(name, quantity);
    res.json(tool);
};

exports.updateTool = (req, res) => {
    const quantity = parseInt(req.body.quantity);

    if (isNaN(quantity) || quantity <= 0) {
        return res.status(400).json({ error: 'Cantidad inválida' });
    }

    const tool = toolService.update(req.params.id, quantity);

    if (!tool) return res.status(404).json({ error: 'No encontrado' });

    res.json(tool);
};

exports.deleteTool = (req, res) => {
    toolService.delete(req.params.id);
    res.json({ message: 'Eliminado' });
};