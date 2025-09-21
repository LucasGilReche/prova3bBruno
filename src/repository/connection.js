import mysql from 'mysql2/promise'


let connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'lucas008',
  database: 'chatDB'
})


export { connection }

