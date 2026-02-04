const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    credits: {
        type: Number,
        default: 2
    },
    lastResetDate: {
        type: Date,
        default: Date.now
    }
});

// Method to check and reset credits if day changed
UserSchema.methods.checkCredits = function () {
    const today = new Date();
    const last = new Date(this.lastResetDate);

    // Simple check if it's a different day (date part)
    if (today.toDateString() !== last.toDateString()) {
        this.credits = 2; // Reset
        this.lastResetDate = today;
    }
    return this.save();
};

module.exports = mongoose.model('User', UserSchema);
