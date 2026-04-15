const mongoose = require('mongoose');

const MeetingSchema = new mongoose.Schema({
    entrepreneurId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    investorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, required: true },
    date: { type: Date, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'accepted', 'rejected'], 
        default: 'pending' 
    }
});

module.exports = mongoose.model('Meeting', MeetingSchema);