const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
    },
    userType: {
        type: String,
        enum: ['user', 'doctor']
    }
})
const User = mongoose.model('user', UserSchema);
module.exports = User;