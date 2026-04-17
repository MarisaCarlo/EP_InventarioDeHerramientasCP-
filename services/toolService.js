const Tool = require('../models/Tool');

let tools = [];
let idCounter = 1;

class ToolService {
    getAll() {
        return tools;
    }

    create(name, quantity) {
        const tool = new Tool(idCounter++, name, quantity);
        tools.push(tool);
        return tool;
    }

    update(id, quantity) {
        const tool = tools.find(t => t.id == id);
        if (!tool) return null;
        tool.quantity = quantity;
        return tool;
    }

    delete(id) {
        tools = tools.filter(t => t.id != id);
    }
}

module.exports = new ToolService();