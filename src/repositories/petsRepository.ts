import mysqlDB from '../adapters/mysqlAdapter';
import { petsEntity } from '../entities/petsEntity';

export class PetsRepository {
  findAll(callback: (err: any, pets?: petsEntity[]) => void): void {
    mysqlDB.query('SELECT * FROM pets', (err, results) => {
      if (err) return callback(err);
      callback(null, results as petsEntity[]);
    });
  }

  findById(id: number, callback: (err: any, pet?: petsEntity | null) => void): void {
    mysqlDB.query('SELECT * FROM pets WHERE id = ?', [id], (err, results) => {
      if (err) return callback(err);
      const pets = results as petsEntity[];
      callback(null, pets.length > 0 ? pets[0] : null);
    });
  }

  create(pet: petsEntity, callback: (err: any, insertId?: number) => void): void {
    mysqlDB.query('INSERT INTO pets SET ?', pet, (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.insertId);
    });
  }

  update(id: number, pet: Partial<petsEntity>, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('UPDATE pets SET ? WHERE id = ?', [pet, id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }

  delete(id: number, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('DELETE FROM pets WHERE id = ?', [id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }
}



