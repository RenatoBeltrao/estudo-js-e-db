const Sequelize = require('sequelize')
const sequelize = new Sequelize('js','postgres','postgres', {
    dialect:'postgres',
    host: 'localhost'
})

module.exports = sequelize