const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session'); // Add session support
const User = require('./models/User');

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://127.0.0.1:27017/registrationDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configure session
app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true,
}));

// Registration Route
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email, password });

    try {
        await newUser.save();
        res.redirect('/login'); // Redirect to login page
    } catch (error) {
        res.status(500).send('Error registering user.');
    }
});

// Login Route
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email, password });
        if (user) {
            req.session.user = user; // Store user in session
            res.redirect('/dashboard'); // Redirect to dashboard
        } else {
            res.send('Invalid credentials.');
        }
    } catch (error) {
        res.status(500).send('Error logging in.');
    }
});

// Dashboard Route (Protected)
app.get('/dashboard', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/login'); // Redirect to login if not logged in
    }
    res.send(`<h1>Welcome, ${req.session.user.name}</h1>
              <p>Email: ${req.session.user.email}</p>
              <a href="/logout">Logout</a>`);
});

// Logout Route
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
