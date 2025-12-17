import { IsNotEmpty, Length } from 'class-validator';

export class CreateCategoriaDto {
  @IsNotEmpty()
  @Length(3, 255)
  nome: string;
}
