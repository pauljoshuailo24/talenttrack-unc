const db = require('../config/db');

// CREATE
exports.createItem = (req, res) => {
    const { item_name, category, quantity, item_condition, status } = req.body;

    const sql = `
        INSERT INTO inventory (item_name, category, quantity, item_condition, status)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [item_name, category, quantity, item_condition, status], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Item created successfully" });
    });
};

// READ
exports.getItems = (req, res) => {
    db.query("SELECT * FROM inventory", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

// UPDATE
exports.updateItem = (req, res) => {
    const { id } = req.params;
    const { item_name, category, quantity, item_condition, status } = req.body;

    const sql = `
        UPDATE inventory
        SET item_name=?, category=?, quantity=?, item_condition=?, status=?
        WHERE id=?
    `;

    db.query(sql, [item_name, category, quantity, item_condition, status, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Item updated successfully" });
    });
};

// DELETE
exports.deleteItem = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM inventory WHERE id=?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Item deleted successfully" });
    });
};