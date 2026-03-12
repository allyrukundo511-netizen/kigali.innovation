const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(bodyParser.json());
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "kigali_innovation_db"
});
db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("Connected to database");
    }
    });
    app.delete("/clients/:id", (req, res) => {

    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid client ID" });
    }
    const sql = "DELETE FROM clients WHERE ID = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ message: "Error deleting client" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Client not found" });
        }

        return res.status(200).json({
            message: "Client deleted successfully"
        });
    });
});