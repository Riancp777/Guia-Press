const Sequelize = require("sequelize")

const connection = new Sequelize('guiapress','root','Rcp9482@',{
    host: 'localhost',
    dialect: 'mysql',
    timezone: "-03:00"
});

module.exports = connection;