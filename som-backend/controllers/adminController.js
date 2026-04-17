const User = require('../models/User');

exports.getPendingUsers = (req, res) => {
    User.findPending((err, users) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(users);
    });
};

exports.approveUser = (req, res) => {
    const { userId, action } = req.body; // action can be 'Approve' or 'Reject'

    if (!userId || !action) {
        return res.status(400).json({ message: 'Please provide userId and action' });
    }

    if (action === 'Reject') {
        User.updateStatus(userId, 'Rejected', (err, changes) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            if (changes === 0) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User rejected successfully' });
        });
    } else if (action === 'Approve') {
        User.updateStatus(userId, 'Approved', (err, changes) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            if (changes === 0) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User approved successfully' });
        });
    } else {
        return res.status(400).json({ message: 'Invalid action. Use Approve or Reject.' });
    }
};
