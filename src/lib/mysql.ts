import mysql from 'mysql2/promise';
import 'dotenv/config';

const connectDB = async () => {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: process.env.MYSQL_DB_USER,
    password: process.env.MYSQL_DB_PASS,
    database: process.env.MYSQL_DB,
  });
  // connection.connect(function (err) {
  //   if (err) throw err;
  //   console.log('Connected!');
  // });
  return connection;
};

export default connectDB();
