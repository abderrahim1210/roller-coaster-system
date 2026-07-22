const mongoose = require('mongoose');
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/roller-coaster-system';

mongoose.connect(MONGODB_URL);

const userSchema = mongoose.Schema({
    id:{
        type:Number
    },
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        requried:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:'client'
    },
    created_at:{
        type:Date,
        default:Date.now
    }
});

module.exports = User = mongoose.model('User',userSchema);