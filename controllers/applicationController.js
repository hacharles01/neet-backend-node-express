const db = require('../config/database');

const createApplication = async (req, res) => {
  try {
    const applicationData = req.body;

    // Check if application with same nationalId already exists
    const existingApplication = await db('applications')
      .where({ nationalId: applicationData.nationalId })
      .first();

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'Application with this National ID already exists'
      });
    }

    // Create application
    const insertResult = await db('applications').insert({
      ...applicationData,
      appliedAt: new Date(),
      updatedAt: new Date()
    });

    // Get created application (SQL Server returns the inserted record differently)
    const newApplication = await db('applications')
      .where({ nationalId: applicationData.nationalId })
      .orderBy('appliedAt', 'desc')
      .first();

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: { application: newApplication }
    });
  } catch (error) {
    console.error('Create application error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const getAllApplications = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let query = db('applications');

    // Filter by status if provided
    if (status && status !== 'All') {
      query = query.where({ status });
    }

    // Get total count
    const totalCount = await query.clone().count('id as count').first();
    const total = parseInt(totalCount.count);

    // Get applications with pagination
    const applications = await query
      .orderBy('appliedAt', 'desc')
      .limit(parseInt(limit))
      .offset(offset);

    res.json({
      success: true,
      data: {
        applications,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get all applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await db('applications')
      .where({ id })
      .first();

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.json({
      success: true,
      data: { application }
    });
  } catch (error) {
    console.error('Get application by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, message } = req.body;

    // Check if application exists
    const application = await db('applications').where({ id }).first();
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Update application status
    await db('applications')
      .where({ id })
      .update({
        status,
        message,
        updatedAt: new Date()
      });

    // Get updated application
    const updatedApplication = await db('applications')
      .where({ id })
      .first();

    res.json({
      success: true,
      message: 'Application status updated successfully',
      data: { application: updatedApplication }
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus
};
