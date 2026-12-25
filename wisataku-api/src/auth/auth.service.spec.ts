import { jest } from '@jest/globals';
import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;

  const prismaMock = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const jwtMock = {
    sign: jest.fn(() => 'fake-token'),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: JwtService, useValue: jwtMock },
      ],
    }).compile();

    service = moduleRef.get<AuthService>(AuthService);
  });

  it('harus menolak registrasi jika email sudah terdaftar', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'ada@example.com',
    });

    await expect(
      service.register('Budi', 'ada@example.com', 'rahasia123'),
    ).rejects.toThrow(ConflictException);
  });

  it('harus mengembalikan access_token jika login valid', async () => {
    const hash = await bcrypt.hash('rahasia123', 10);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'admin@wisataku.id',
      passwordHash: hash,
      role: 'admin',
    });

    const result = await service.login('admin@wisataku.id', 'rahasia123');
    expect(result).toEqual({
      access_token: 'fake-token',
      token_type: 'Bearer',
    });
  });

  it('harus menolak login jika password salah', async () => {
    const hash = await bcrypt.hash('rahasia123', 10);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'admin@wisataku.id',
      passwordHash: hash,
      role: 'admin',
    });

    await expect(
      service.login('admin@wisataku.id', 'salahpassword'),
    ).rejects.toThrow(UnauthorizedException);
  });
});