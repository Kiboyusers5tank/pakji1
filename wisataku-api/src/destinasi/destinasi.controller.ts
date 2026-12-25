import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  Query,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBody,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { DestinasiService } from './destinasi.service';
import { QueryDestinasiDto } from './dto/query-destinasi.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('Destinasi')
@Controller('destinasi')
export class DestinasiController {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Menampilkan daftar destinasi (paginasi, pencarian, dan filter kategori)',
  })
  getDestinasi(@Query() query: QueryDestinasiDto) {
    return this.destinasiService.getDestinasiWithQuery(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Menampilkan destinasi berdasarkan ID' })
  getDestinasiById(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.getDestinasiById(id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Menambahkan destinasi baru (khusus admin)' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['nama', 'kategori', 'hargaTiket'],
      properties: {
        nama: {
          type: 'string',
          example: 'Pantai Kuta Mandalika',
        },
        kategori: {
          type: 'string',
          example: 'Pantai',
        },
        lokasi: {
          type: 'string',
          example: 'Lombok Tengah, NTB',
        },
        hargaTiket: {
          type: 'number',
          example: 10000,
        },
      },
    },
  })
  createDestinasi(@Body() data: any) {
    return this.destinasiService.createDestinasi(data);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Mengubah data destinasi (khusus admin)' })
  updateDestinasi(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: any,
  ) {
    return this.destinasiService.updateDestinasi(id, data);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Menghapus destinasi (khusus admin)' })
  deleteDestinasi(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.deleteDestinasi(id);
  }
}
