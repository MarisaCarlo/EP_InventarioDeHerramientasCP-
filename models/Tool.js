const BaseModel = require('./BaseModel');

class Tool extends BaseModel {
    constructor(id, name, quantity) {
        super(id);
        this.name = name;
        this.quantity = quantity;
    }
}

module.exports = Tool;