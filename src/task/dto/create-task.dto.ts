import { IsDateString, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  description?: string;

  @IsEnum(['PENDING', 'IN_PROGRESS', 'DONE'])
  status: 'PENDING' | 'IN_PROGRESS' | 'DONE' = 'PENDING';

  @IsDateString()
  dueDate!: string;
}
