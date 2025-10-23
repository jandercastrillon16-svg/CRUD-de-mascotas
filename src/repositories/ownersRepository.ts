import mysqlDB from '../adapters/mysqlAdapter';
import { ownersEntity } from '../entities/ownersEntity';

export class OwnersRepository {
  findAll(callback: (err: any, owners?: ownersEntity[]) => void): void {
    mysqlDB.query('SELECT * FROM owners', (err, results) => {
      if (err) return callback(err);
      callback(null, results as ownersEntity[]);
    });
  }

  findById(id: number, callback: (err: any, owner?: ownersEntity | null) => void): void {
    mysqlDB.query('SELECT * FROM owners WHERE id = ?', [id], (err, results) => {
      if (err) return callback(err);
      const owners = results as ownersEntity[];
      callback(null, owners.length > 0 ? owners[0] : null);
    });
  }

  create(owner: ownersEntity, callback: (err: any, insertId?: number) => void): void {
    mysqlDB.query('INSERT INTO owners SET ?', owner, (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.insertId);
    });
  }

  update(id: number, owner: Partial<ownersEntity>, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('UPDATE owners SET ? WHERE id = ?', [owner, id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }

  delete(id: number, callback: (err: any, affectedRows?: number) => void): void {
    mysqlDB.query('DELETE FROM owners WHERE id = ?', [id], (err, result: any) => {
      if (err) return callback(err);
      callback(null, result.affectedRows);
    });
  }
}
