import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class QueryDestinasiDto {
  @ApiPropertyOptional({
    description: 'Nomor halaman (mulai dari 1)',
    example: 1,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'page harus berupa bilangan bulat' })
  @Min(1, { message: 'page minimal 1' })
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Jumlah data per halaman (minimal 1)',
    example: 5,
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'limit harus berupa bilangan bulat' })
  @Min(1, { message: 'limit minimal 1' })
  limit?: number = 10;

  @ApiPropertyOptional({
    description: 'Kata kunci pencarian berdasarkan nama atau lokasi destinasi',
    example: 'Lombok',
  })
  @IsOptional()
  @IsString({ message: 'search harus berupa teks' })
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan kategori destinasi',
    example: 'Pantai',
  })
  @IsOptional()
  @IsString({ message: 'kategori harus berupa teks' })
  kategori?: string;
}
