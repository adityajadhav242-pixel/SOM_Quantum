const Report = require('../models/Report');

exports.createReport = async (req, res) => {
  try {
    const { batchId, status, report } = req.body;
    const userId = req.user?.id || null;
    const record = await Report.create({ batchId: batchId || null, status: status || null, userId, reportJson: JSON.stringify(report || {}) });
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({ success: false, message: 'Failed to save report', error: error.message });
  }
};

exports.listReports = async (req, res) => {
  try {
    const reports = await Report.findAll({ order: [['createdAt', 'DESC']], limit: 200 });
    res.json({ success: true, data: reports });
  } catch (error) {
    console.error('List reports error:', error);
    res.status(500).json({ success: false, message: 'Failed to list reports', error: error.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const id = req.params.id;
    const report = await require('../models/Report').findByPk(id);
    if (!report) return res.status(404).json({ success: false, message: 'Report not found' });
    res.json({ success: true, data: report });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({ success: false, message: 'Failed to get report', error: error.message });
  }
};
