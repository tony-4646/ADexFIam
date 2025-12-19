const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const proveedoresRoutes = require("./routers/proveedores.routes");
const productosRoutes = require("./routers/productos.routes");
const entradasRoutes = require("./routers/entradas.routes");
const vstockbajoRoutes = require("./routers/vstockbajo.routes");

app.use("/api/proveedores", proveedoresRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/entradas", entradasRoutes);
app.use("/api/reportes/stock-bajo", vstockbajoRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Servidor ejecutándose en el puerto", PORT);
});