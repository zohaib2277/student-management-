
const { Sequelize } = require('sequelize');

const config = require('../config/config')[
    process.env.NODE_ENV || 'development'
];

console.log('Database Configuration:', {
    username: config.username,
    database: config.database,
    host: config.host,
    port: config.port
});

const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
);

const Student = require('./student')(sequelize);

module.exports = { sequelize, Student };
