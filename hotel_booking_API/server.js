const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hotel Booking API is running...');
});

const PORT = 3001;  // ← CHANGED to 3001
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});