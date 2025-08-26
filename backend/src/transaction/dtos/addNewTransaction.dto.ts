import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class addNewUserDto {
  @IsNumber()
  Amount: number;

  @IsString()
  @IsNotEmpty()
  @IsEnum(['USD', 'LBP'])
  Currency: 'USD' | 'LBP';

  @IsString()
  @IsNotEmpty()
  UserNote: string;
}
