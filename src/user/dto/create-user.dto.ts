import { IsString, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Виктор Неопознанный', description: 'Имя пользователя' })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'viktor@gmail.com',
    description: 'Email пользоватееля',
  })
  @IsEmail()
  email: string;
}
