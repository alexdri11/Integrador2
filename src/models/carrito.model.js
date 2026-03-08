const mongoose = require("mongoose");

const carritoSchema = new mongoose.Schema({
  productos: Array,
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Carrito", carritoSchema);