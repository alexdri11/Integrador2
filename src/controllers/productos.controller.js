const Producto = require("../models/producto.model");

exports.getProductos = async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
};

exports.getProductoById = async (req, res) => {
  const producto = await Producto.findById(req.params.id);
  res.json(producto);
};

exports.createProducto = async (req, res) => {
  const nuevo = new Producto(req.body);
  await nuevo.save();
  res.json(nuevo);
};

exports.updateProducto = async (req, res) => {
  const actualizado = await Producto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizado);
};

exports.deleteProducto = async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Producto eliminado" });
};