
const { Op } = require('sequelize');
const { Student } = require('../models');

// Reusable 404 response
const notFound = (res) =>
  res.status(404).json({
    success: false,
    message: 'Student not found'
  });


// 1. CREATE STUDENT (POST)
exports.create = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 2. GET ALL STUDENTS (GET)
exports.getAll = async (req, res) => {
  try {
    const search = String(req.query.search || '').trim();

    const pattern = `%${search.replace(/[\\%_]/g, '\\$&')}%`;

    const where = search
      ? {
          [Op.or]: ['name', 'email', 'course'].map((field) => ({
            [field]: {
              [Op.iLike]: pattern
            }
          }))
        }
      : {};

    const students = await Student.findAll({
      where,
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 3. GET STUDENT BY ID (GET)
exports.getById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) return notFound(res);

    res.status(200).json({
      success: true,
      data: student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 4. UPDATE COMPLETE STUDENT (PUT)
exports.update = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) return notFound(res);

    await student.update(req.body);

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 5. PARTIAL UPDATE STUDENT (PATCH)
exports.patchUpdate = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) return notFound(res);

    const allowedFields = [
      'name',
      'email',
      'phone',
      'age',
      'course'
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided'
      });
    }

    await student.update(updates);

    res.status(200).json({
      success: true,
      message: 'Student partially updated successfully',
      data: student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 6. DELETE STUDENT (DELETE)
exports.remove = async (req, res) => {
  try {
    const deleted = await Student.destroy({
      where: {
        id: req.params.id
      }
    });

    if (!deleted) return notFound(res);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
