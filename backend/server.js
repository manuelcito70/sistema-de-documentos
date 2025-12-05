// backend/server.js
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// Clave secreta para firmar JWT
const SECRET_KEY = "mi_clave_secreta_super_segura";

// Usuario de ejemplo
const usuarioDemo = {
  username: "admin",
  password: "1234"
};

// Ruta de login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === usuarioDemo.username && password === usuarioDemo.password) {
    // Generar JWT
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ mensaje: "¡Inicio de sesión exitoso!", token });
  } else {
    res.status(401).json({ mensaje: "Usuario o contraseña incorrectos" });
  }
});

// Ruta protegida
app.get("/api/protegida", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ mensaje: "Token faltante" });

  const token = authHeader.split(" ")[1]; // Bearer <token>

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json({ mensaje: `Hola ${decoded.username}, estás autorizado` });
  } catch (error) {
    res.status(401).json({ mensaje: "Token inválido" });
  }
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor backend corriendo en http://localhost:3000");
});
