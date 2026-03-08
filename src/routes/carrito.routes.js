const express = require("express");
const router = express.Router();
const controller = require("../controllers/carrito.controller");

router.post("/", controller.enviarCarrito);

module.exports = router;