import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePartsOfSpeechDto } from './dto/create-parts-of-speech.dto';
import { UpdatePartsOfSpeechDto } from './dto/update-parts-of-speech.dto';

import { PrismaService } from '../../config/database/prisma.service';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class PartsOfSpeechService {
  constructor (private readonly prisma : PrismaService) {}
  async create(dto: CreatePartsOfSpeechDto) {
    
    const language = await this.prisma.languages.findUnique({where : {id : dto.language_id},})
    if (!language) {
      throw new NotFoundException('Bu til topilmadi')
    }
    const partOfSpeech = await this.prisma.parts_of_speech.create({data : dto})
    return successRes(partOfSpeech, 201)
  }

  async findAll() {
  
    return `This action returns all partsOfSpeech`;
  }

  findOne(id: number) {
    return `This action returns a #${id} partsOfSpeech`;
  }

  update(id: number, updatePartsOfSpeechDto: UpdatePartsOfSpeechDto) {
    return `This action updates a #${id} partsOfSpeech`;
  }

  remove(id: number) {
    return `This action removes a #${id} partsOfSpeech`;
  }
}
