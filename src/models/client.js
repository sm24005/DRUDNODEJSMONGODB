const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true},
});

module.exports = mongoose.model('Client', clientSchema);