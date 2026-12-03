
import { ConflictException } from '@nestjs/common';
import { Prisma } from '../../../../generated/prisma/client';

export function handlePrismaError(error: unknown): never {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  ) {
    const field = String(error.meta?.target ?? 'Noma’lum maydon');

    throw new ConflictException(
      `${field} maydoni allaqachon mavjud`,
    );
  }

  throw error;
}
