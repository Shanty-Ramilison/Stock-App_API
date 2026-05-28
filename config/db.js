const mysql= require ('mysql2/promise') //promise pour utiliser async/await

require('dotenv').config() //acces au .env

const pool= mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections:true,
    connectionLimit:10,
})

pool.getConnection()
    .then(()=> console.log("✅ MySQL est connectee !"))
    .catch(err=> console.error('❌ Erreur MySQL :', err.message))

module.exports=pool

