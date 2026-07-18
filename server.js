require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express()
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
     next ();
});

app.get('/', (req, res) => {
  res.send('My Week 2 API!')
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });

    }
    res.json({ message: 'User created successfully', user: { name, email } });
});
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `User with ID ${id} retrieved successfully` });
});
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});