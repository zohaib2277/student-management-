const { Op } = require('sequelize');
const { Student } = require('../models');

const notFound = (res) => res.status(404).json({ success: false, message: 'Student not found' });

exports.create = async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ success: true, message: 'Student created', data: student });
};

exports.getAll = async (req, res) => {
  const search = String(req.query.search || '').trim();
  const pattern = `%${search.replace(/[\\%_]/g, '\\$&')}%`;
  const where = search
    ? { [Op.or]: ['name', 'email', 'course', 'teacherName'].map((f) => ({ [f]: { [Op.iLike]: pattern } })) }
    : {};
  const students = await Student.findAll({ where, order: [['id', 'DESC']] });
  res.json({ success: true, count: students.length, data: students });
};

exports.getById = async (req, res) => {
  const student = await Student.findByPk(req.params.id);
  if (!student) return notFound(res);
  res.json({ success: true, data: student });
};

exports.update = async (req, res) => {
  const student = await Student.findByPk(req.params.id);
  if (!student) return notFound(res);
  await student.update(req.body);
  res.json({ success: true, message: 'Student updated', data: student });
};

exports.remove = async (req, res) => {
  const deleted = await Student.destroy({ where: { id: req.params.id } });
  if (!deleted) return notFound(res);
  res.json({ success: true, message: 'Student deleted' });
};
