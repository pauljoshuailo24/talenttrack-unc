const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json()); // 🔥 THIS IS REQUIRED

const inventoryRoutes = require('./routes/inventoryRoutes');
app.use('/api', inventoryRoutes);

app.listen(5000, () => {
    console.log('Server running on port 5000');
});