const mongoose = require('mongoose');
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/roller-coaster-system';

mongoose.connect(MONGODB_URL);

const rideSchema = mongoose.Schema({
    id:{
        type:Number
    },
    name:{
        type:String,
        required:true
    },
    minHeight:{
        type:Number,
        required:true
    },
    isOperational:{
        type:Boolean,
        default:true
    },
    created_at:{
        type:Date,
        default:Date.now
    }
});

module.exports = Ride = mongoose.model('Ride',rideSchema);