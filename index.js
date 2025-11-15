// 1. Import Express
const express = require('express');

// 2. Create the app
const app = express();

// 3. Add the /about route
app.get('/about', (req, res) => {
    res.send('About Page');
});

// 4. Optional: add a root route
app.get('/', (req, res) => {
    res.send('Home Page');
});

// 5. Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

