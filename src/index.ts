import mysqlDB from './adapters/mysqlAdapter';

mysqlDB.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL!');
});

export default mysqlDB;
