const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'knot.Geo:24',
    database: 'talenttrack_inventory'
});

connection.connect((err) => {
    if (err) {
        console.log('Database connection failed', err);
    } else {
        console.log('Connected to MySQL');
    }
});

module.exports = connection;