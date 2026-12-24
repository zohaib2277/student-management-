const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define('Student', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true }
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    phone: { type: DataTypes.STRING(20) },
    age: { type: DataTypes.INTEGER, validate: { isInt: true, min: 1, max: 120 } },
    course: { type: DataTypes.STRING(100) },
    teacherName: { type: DataTypes.STRING(100) }
  }, { tableName: 'students', timestamps: true });
