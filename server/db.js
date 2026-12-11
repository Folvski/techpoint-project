const mysql = require("mysql2/promise");

module.exports = mysql.createPool({
  host: "MySQL-8.4",
  user: "root",
  password: "",
  database: "techpoint",
  decimalNumbers: true,
});