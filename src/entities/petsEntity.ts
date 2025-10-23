
export class petsEntity {
  constructor(
    public id: number,
    public nombre: string,
    public fechaNacimiento: Date | null,
    public sexo: string | null,
    public peso: number | null,
    public ownerId: number,
    public breedId: number,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}

