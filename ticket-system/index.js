const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 4003;
const authenticate = require('../middleware/auth');
const Ticket = require('./Ticket');
const User = require('../auth-service/User');
const Ride = require('../ride-service/Ride');
function run() {
    app.post('/ticket', authenticate, async (req, res) => {
        const { userId, rideId, bookingDate } = req.body;
        if (!userId || !rideId || !bookingDate) return res.status(404).json({ 'message': 'All fields is obligatory userId, rideId and bookingDate' });
        const tickets = await Ticket.find({});
        const ids = tickets.map(t => t.id);
        const last_id = ids.length > 0 ? Math.max(...ids) : 0;
        const id = last_id + 1;
        const users = await User.find({});
        const rides = await Ride.find({});
        const user_existe = users.find(u => u.id === userId);
        const ride_existe = rides.find(r => r.id === rideId);
        if (!user_existe) return res.status(404).json({ 'message': 'User by this id not existe' });
        if (!ride_existe) return res.status(404).json({ 'message': 'Ride by this id not existe' });
        const ticket = await Ticket.create({ id: id, userId: userId, rideId: rideId, bookingDate: bookingDate });
        ticket.save();
        return res.status(200).json({ 'message': 'Ticket Saved Successfully' });
    });

    app.get('/ticket', authenticate, async (req, res) => {
        const tickets = await Ticket.find({});
        return res.status(200).json(tickets);
    });

    app.put('/ticket/:id', authenticate, async (req, res) => {
        const id = Number(parseInt(req.params.id));
        const { bookingDate } = req.body;
        const ticket = await Ticket.findOne({ id });
        if (!ticket) return res.status(404).json({ 'message': 'Ticket by this id not existe' });
        await Ticket.updateOne({ id }, { bookingDate });
        return res.status(200).json({ 'message': 'Ticket Date Updated Successfully' });
    });

    app.delete('/ticket/:id',authenticate,async (req,res) => {
        const id = Number(parseInt(req.params.id));
        const ticket = await Ticket.findOne({id});
        if (!ticket) return res.status(404).json({'message':'Ticket by this id not existe'});
        await Ticket.deleteOne({id});
        return res.status(200).json({'message':'Ticket Deleted Successfully'});
    });
}

run();

app.listen(PORT, () => {
    console.log(`Ticket Server Started At ${PORT}`);
});