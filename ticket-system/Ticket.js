const mongoose = require('mongoose');
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/roller-coaster-system';

mongoose.connect(MONGODB_URL);

const ticketSchema = mongoose.Schema({
    id:{
        type:Number
    },
    userId: {
        type: Number,
        required: true
    },
    rideId: {
        type: Number,
        required: true
    },
    bookingDate: {
        type: Date,
        required:true
    }
});

module.exports = Ticket = mongoose.model('Ticket',ticketSchema);