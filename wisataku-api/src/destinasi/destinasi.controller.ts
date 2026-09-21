import { Controller, Get } from '@nestjs/common';
import { DestinasiService } from './destinasi/destinasi.service';

@Controller('destinasi')
export class DestinasiController {
  constructor(private readonly destinasiService: DestinasiService) {}

  @Get()
  getDestinasi() {
    return this.destinasiService.getDestinasi();
  }
}