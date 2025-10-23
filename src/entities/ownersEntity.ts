// Owner.ts
export class ownersEntity {
  constructor(
    public id: number,
    public nombre: string,
    public email: string,
    public telefono: string | null,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}
