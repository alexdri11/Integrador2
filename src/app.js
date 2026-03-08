const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const productosRoutes = require("./routes/productos.routes");
const carritoRoutes = require("./routes/carrito.routes");

app.use("/api/productos", productosRoutes);
app.use("/api/carrito", carritoRoutes);

module.exports = app;