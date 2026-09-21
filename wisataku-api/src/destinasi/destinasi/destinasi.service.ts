import { Injectable } from '@nestjs/common';

@Injectable()
export class DestinasiService {
  getDestinasi() {
    return [
      {
        id: 1,
        nama: 'Pantai Kuta',
        lokasi: 'Badung, Bali',
        deskripsi:
          'Pantai terkenal dengan pemandangan sunset dan suasana wisata yang ramai.',
      },
      {
        id: 2,
        nama: 'Tanah Lot',
        lokasi: 'Tabanan, Bali',
        deskripsi:
          'Destinasi wisata dengan pura yang berada di atas batu karang di tepi laut.',
      },
      {
        id: 3,
        nama: 'Ubud',
        lokasi: 'Gianyar, Bali',
        deskripsi:
          'Kawasan wisata yang terkenal dengan seni, budaya, dan pemandangan alam.',
      },
    ];
  }
}