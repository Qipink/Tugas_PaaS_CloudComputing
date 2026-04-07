const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Poin 3: Membaca Environment Variable dari Dashboard Render
const APP_NAME = "Tugas PaaS Kelompok 4";

// Middleware untuk file statis (CSS, JS)
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Endpoint tambahan untuk membuktikan Env Var terbaca
app.get('/info', (req, res) => {
    res.json({ app_name: APP_NAME, status: "200 OK" });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log(`Variable APP_NAME: ${APP_NAME}`);
});