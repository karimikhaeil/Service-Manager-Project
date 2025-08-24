const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "ServiceManager1@",
  database: "prod_service_manager_db",
});

module.exports = pool.promise();
