const mongoose = require('mongoose');


mongoose.connect('mongodb://127.0.0.1:27017/crud_mongodb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Conexión exitosa a MongoDB'))
.catch(err => console.error('Error de conexión a MongoDB:', err));

module.exports = mongoose;