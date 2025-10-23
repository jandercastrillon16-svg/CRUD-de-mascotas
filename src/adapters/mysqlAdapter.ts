import * as mysql from 'mysql2';
import { envs } from '../config';

const mysqlDB = mysql.createConnection({
  host: envs.MYSQL_HOST,
  user: envs.MYSQL_USER,
  password: envs.MYSQL_PASSWORD,
  database: envs.MYSQL_DATABASE,
  port: envs.MYSQL_PORT,
});

export default mysqlDB;