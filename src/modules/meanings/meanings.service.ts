import { Injectable } from '@nestjs/common';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';

@Injectable()
export class MeaningsService {
  create(createMeaningDto: CreateMeaningDto) {
    return 'This action adds a new meaning';
  }

  findAll() {
    return `This action returns all meanings`;
  }

  findOne(id: number) {
    return `This action returns a #${id} meaning`;
  }

  update(id: number, updateMeaningDto: UpdateMeaningDto) {
    return `This action updates a #${id} meaning`;
  }

  remove(id: number) {
    return `This action removes a #${id} meaning`;
  }
}
