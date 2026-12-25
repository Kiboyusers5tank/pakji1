import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { QueryDestinasiDto } from './dto/query-destinasi.dto';

@Injectable()
export class DestinasiService {
  constructor(private readonly prisma: PrismaService) {}

  async getDestinasiWithQuery(query: QueryDestinasiDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    const search = query.search?.trim();
    if (search) {
      where.OR = [
        { nama: { contains: search } },
        { lokasi: { contains: search } },
      ];
    }

    const kategori = query.kategori?.trim();
    if (kategori) {
      where.kategori = { contains: kategori };
    }

    const [data, total] = await Promise.all([
      this.prisma.destinasi.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { id: 'asc' },
        include: {
          ulasan: true,
          fasilitas: true,
        },
      }),
      this.prisma.destinasi.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
      },
    };
  }

  async getDestinasi() {
    return this.prisma.destinasi.findMany({
      include: {
        ulasan: true,
        fasilitas: true,
      },
    });
  }

  async getDestinasiById(id: number) {
    const destinasi = await this.prisma.destinasi.findUnique({
      where: { id },
      include: {
        ulasan: true,
        fasilitas: true,
      },
    });

    if (!destinasi) {
      throw new NotFoundException('Destinasi tidak ditemukan');
    }

    return destinasi;
  }

  async createDestinasi(data: any) {
    if (!data?.nama || !data?.kategori || data?.hargaTiket === undefined) {
      throw new BadRequestException('nama, kategori, dan hargaTiket wajib diisi');
    }

    return this.prisma.destinasi.create({
      data: {
        nama: data.nama,
        kategori: data.kategori,
        lokasi: data.lokasi ?? null,
        hargaTiket: Number(data.hargaTiket),
        ratingRata: data.ratingRata !== undefined ? Number(data.ratingRata) : 0,
      },
    });
  }

  async updateDestinasi(id: number, data: any) {
    await this.getDestinasiById(id);

    const updateData: any = {};

    if (data.nama !== undefined) {
      updateData.nama = data.nama;
    }
    if (data.kategori !== undefined) {
      updateData.kategori = data.kategori;
    }
    if (data.lokasi !== undefined) {
      updateData.lokasi = data.lokasi;
    }
    if (data.hargaTiket !== undefined) {
      updateData.hargaTiket = Number(data.hargaTiket);
    }
    if (data.ratingRata !== undefined) {
      updateData.ratingRata = Number(data.ratingRata);
    }

    if (Object.keys(updateData).length === 0) {
      throw new BadRequestException('Tidak ada data yang diubah');
    }

    return this.prisma.destinasi.update({
      where: { id },
      data: updateData,
    });
  }

  async deleteDestinasi(id: number) {
    await this.getDestinasiById(id);

    return this.prisma.$transaction(async (tx) => {
      await tx.ulasan.deleteMany({
        where: { destinasiId: id },
      });

      await tx.fasilitas.deleteMany({
        where: { destinasiId: id },
      });

      return tx.destinasi.delete({
        where: { id },
      });
    });
  }
}
