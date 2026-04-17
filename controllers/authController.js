const bcrypt = require('bcrypt');

let users = [];

exports.register = async (req, res) => {
    const { username, password } = req.body;

    const hash = await bcrypt.hash(password, 10);
    users.push({ username, password: hash });

    res.json({ message: 'Usuario creado' });
};