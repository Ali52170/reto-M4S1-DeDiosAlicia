
require("dotenv").config();

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${process.env.NOMBRE_APP || "Mi aplicación de mensajes"}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #eef2ff;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                }
                .contenedor {
                    background: white;
                    padding: 30px;
                    border-radius: 15px;
                    width: 90%;
                    max-width: 450px;
                    box-shadow: 0 5px 20px #0002;
                }
                h1 { color: #4338ca; }
                input, textarea, button {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 12px;
                    margin-top: 12px;
                    border-radius: 8px;
                    border: 1px solid #ccc;
                    font-size: 16px;
                }
                button {
                    background: #4338ca;
                    color: white;
                    border: none;
                    cursor: pointer;
                }
                button:hover { background: #312e81; }
                .mensaje {
                    background: #eef2ff;
                    padding: 12px;
                    border-radius: 8px;
                    margin-top: 12px;
                    overflow-wrap: anywhere;
                }
            </style>
        </head>
        <body>
            <main class="contenedor">
                <h1>${process.env.NOMBRE_APP || "Mi aplicación de mensajes"}</h1>
                <p>Escribe tu nombre y deja un mensaje.</p>

                <form action="/mensaje" method="POST">
                    <input type="text" name="nombre" placeholder="Tu nombre" required>
                    <textarea name="mensaje" placeholder="Escribe tu mensaje" required></textarea>
                    <button type="submit">Enviar mensaje</button>
                </form>

                <h2>Mensajes recibidos</h2>
                <div id="mensajes"></div>
            </main>

            <script>
                async function cargarMensajes() {
                    const respuesta = await fetch("/mensajes");
                    const mensajes = await respuesta.json();
                    const contenedor = document.getElementById("mensajes");

                    contenedor.innerHTML = "";

                    mensajes.forEach(item => {
                        const elemento = document.createElement("div");
                        elemento.className = "mensaje";

                        const nombre = document.createElement("strong");
                        nombre.textContent = item.nombre;

                        const texto = document.createElement("p");
                        texto.textContent = item.mensaje;

                        elemento.append(nombre, texto);
                        contenedor.appendChild(elemento);
                    });
                }

                cargarMensajes();
            </script>
        </body>
        </html>
    `);
});

const mensajes = [];

app.post("/mensaje", (req, res) => {
    const { nombre, mensaje } = req.body;

    if (!nombre || !mensaje) {
        return res.status(400).send("Debes completar todos los campos.");
    }

    mensajes.push({
        nombre: nombre.trim(),
        mensaje: mensaje.trim()
    });

    res.redirect("/");
});

app.get("/mensajes", (req, res) => {
    res.json(mensajes);
});

app.listen(PORT, () => {
    console.log(`Aplicación activa en el puerto ${PORT}`);
});
