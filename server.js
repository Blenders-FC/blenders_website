const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const PORT = 3000;

// Ruta para recibir los datos del formulario
app.post("/submit", (req, res) => {
    const email = req.body.email;

    if (!email) {
        return res.status(400).json({ error: "Email is required" });
    }

    // Escribe el email en un archivo CSV
    const csvLine = `${email}\n`;

    fs.appendFile("emails.csv", csvLine, (err) => {
        if (err) {
            console.error("Error writing to CSV file", err);
            return res.status(500).json({ error: "Failed to save email" });
        }
        console.log("Email saved:", email);
        res.status(200).json({ message: "Email saved successfully!" });
    });
});

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
