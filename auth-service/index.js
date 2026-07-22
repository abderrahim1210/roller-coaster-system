const express = require('express');
const app = express();
app.use(express.json());
const User = require('./User');
const PORT = process.env.PORT || 4001;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.SECRET_KEY || "ROLLERCOASTER_SECRET_KEY";

function run() {
    app.post('/signup', async (req, res) => {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) return res.status(400).json({ 'message': 'Username, Email, Password is obligatory' });
        const userExiste = await User.findOne({ email });
        if (userExiste) return res.status(200).json({ 'message': 'User already existe by this email, please enter with another email.' });
        const users = await User.find({});
        const ids = users.map(u => u.id);
        const last_id = ids.length > 0 ? Math.max(...ids) : 0;
        const id = last_id + 1;

        const hashedPassword = await bcrypt.hash(password,5);
        const payload = { id: id, username: username, email:email, password: hashedPassword, role: role };
        const user = await User.create(payload);
        user.save();
        return res.status(201).json({ 'message': 'User created successfully', user });
    });

    app.post('/login', async (req, res) => {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(403).json({ 'message': 'User not found' });
        const passwordMismatch = await bcrypt.compare(password, user.password);
        if (!passwordMismatch) return res.status(403).json({ 'message': 'Password not correct' });
        const payload = { email, password };
        const token = jwt.sign(payload, SECRET_KEY, {expiresIn:'24h'});
        return res.status(201).json({ 'message': 'Your logged successfully', token });
    });
};

run();

app.listen(PORT, () => {
    console.log(`Auth Service Started At ${PORT}`);
});