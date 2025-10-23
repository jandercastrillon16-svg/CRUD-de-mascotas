import mysqlDB from '../adapters/mysqlAdapter';
import { breedEntity } from '../entities/breedEntity';

export class BreedsRepository {
  findAll(callback: (err: any, breeds?: breedEntity[]) => void): void {
    mysqlDB.query('SELECT * FROM breeds', (err, results) => {
      if (err) return callback(err);
      callback(null, results as breedEntity[]);
    });
  }

  findById(id: number, callback: (err: any, breed?: breedEntity | null) => void): void {
    mysqlDB.query('SELECT * FROM breeds WHERE id = ?', [id], (err, results) => {
      if (err) return callback(err);
      const breeds = results as breedEntity[];
      callback(null, breeds.length > 0 ? breeds[0] : null);
    });
  }

  create(breed: breedEntity, callback: (err: any, insertId?: number) => void): void {
    mysqlDB.query('INSERT INTO breeds SET ?', breed, (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.insertId);
    });
  }

  update(id: number, breed: Partial<breedEntity>, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('UPDATE breeds SET ? WHERE id = ?', [breed, id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }

  delete(id: number, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('DELETE FROM breeds WHERE id = ?', [id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }
}
