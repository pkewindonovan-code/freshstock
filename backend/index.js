const express = require("express");
const cors = require("cors");
const productosRoutes = require("./routes/productos");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API FreshStock funcionando");
});

app.use("/productos", productosRoutes);

app.listen(3001, () => {
  console.log("Servidor en http://localhost:3001");
});