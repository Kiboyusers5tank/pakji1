export class DestinasiService {
  private destinasi = [
    {
      id: 1,
      nama: 'Pantai Kuta',
      lokasi: 'Badung, Bali',
      deskripsi: 'Pantai dengan pemandangan matahari terbenam.',
    },
    {
      id: 2,
      nama: 'Tanah Lot',
      lokasi: 'Tabanan, Bali',
      deskripsi: 'Pura di atas batu karang.',
    },
    {
      id: 3,
      nama: 'Ubud',
      lokasi: 'Gianyar, Bali',
      deskripsi: 'Wisata seni, budaya, dan alam.',
    },
  ];

  private ulasan: any[] = [];

  getDestinasi() {
    return this.destinasi;
  }

  getDestinasiById(id: number) {
    return this.destinasi.find((item) => item.id === id) ?? null;
  }

  createDestinasi(data: any) {
    const idBaru =
      this.destinasi.length > 0
        ? Math.max(...this.destinasi.map((item) => item.id)) + 1
        : 1;

    const destinasiBaru = { id: idBaru, ...data };
    this.destinasi.push(destinasiBaru);

    return destinasiBaru;
  }

  updateDestinasi(id: number, data: any) {
    const index = this.destinasi.findIndex((item) => item.id === id);

    if (index === -1) {
      return { pesan: 'Destinasi tidak ditemukan' };
    }

    this.destinasi[index] = {
      ...this.destinasi[index],
      ...data,
      id,
    };

    return this.destinasi[index];
  }

  deleteDestinasi(id: number) {
    const index = this.destinasi.findIndex((item) => item.id === id);

    if (index === -1) {
      return { pesan: 'Destinasi tidak ditemukan' };
    }

    const hasil = this.destinasi.splice(index, 1);

    return {
      pesan: 'Destinasi berhasil dihapus',
      data: hasil[0],
    };
  }

  getUlasan(id: number) {
    const ada = this.destinasi.some((item) => item.id === id);

    if (!ada) {
      return { pesan: 'Destinasi tidak ditemukan' };
    }

    return this.ulasan.filter((item) => item.destinasiId === id);
  }
}