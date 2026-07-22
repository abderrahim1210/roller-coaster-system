const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 4002;
const SECRET_KEY = process.env.SECRET_KEY || 'ROLLERCOASTER_SECRET_KEY';
const Ride = require('./Ride');
const authenticated = require('../middleware/auth.js');
function run() {
    app.post('/ride', authenticated, async (req, res) => {
        const { name, minHeight, isOperational } = req.body;
        if (!name || !minHeight) return res.status(401).json({ 'message': 'Name, MinHeight fields is obligatory' });
        const rides = await Ride.find({});
        const ids = rides.map(r => r.id);
        const last_id = ids.length > 0 ? Math.max(...ids) : 0;
        const id = last_id + 1;
        const payload = { id, name, minHeight, isOperational };
        const ride = await Ride.create(payload);
        ride.save();
        return res.status(201).json({ 'message': 'Ride added successfully' });
    });

    app.get('/ride', async (req, res) => {
        const rides = await Ride.find({});
        if (rides.length < 0) return res.status(200).json({ 'message': 'Rides tables is empty' });
        return res.status(200).json(rides);
    });

    app.get('/ride/:id', async (req, res) => {
        const id = Number(parseInt(req.params.id));
        const ride = await Ride.findOne({ id });
        if (!ride) return res.status(404).json({ 'message': 'Ride by this id not existe' });
        return res.status(200).json({ ride });
    });

    app.put('/ride/:id', authenticated, async (req, res) => {
        const id = Number(parseInt(req.params.id));
        const { name, minHeight, isOperational } = req.body;
        const ride = await Ride.findOne({ id });
        if (!ride) return res.status(404).json({ 'message': 'Ride not existe' });
        await Ride.updateOne({ id }, { name: name, minHeight: minHeight, isOperational: isOperational });
        return res.status(200).json({ 'message': 'Ride Updated Successfully' });
    });

    app.delete('/ride/:id', authenticated, async (req, res) => {
        const id = Number(parseInt(req.params.id));
        const ride = await Ride.findOne({ id });
        if (!ride) return res.status(404).json({ 'message': 'Ride not found' });
        await Ride.deleteOne({ id });
        return res.status(200).json({ 'message': 'Ride delted successfully' });
    });
}

run();

app.listen(PORT, () => {
    console.log(`Ride Service Started At ${PORT}`);
});