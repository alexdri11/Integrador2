const Carrito = require("../models/carrito.model");

exports.enviarCarrito = async (req, res) => {
  console.log("Carrito recibido:", req.body);

  const nuevo = new Carrito({
    productos: req.body
  });

  await nuevo.save();

  res.json({ mensaje: "Carrito recibido" });
};