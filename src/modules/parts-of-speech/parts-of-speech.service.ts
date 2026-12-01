import { Injectable } from '@nestjs/common';
import { CreatePartsOfSpeechDto } from './dto/create-parts-of-speech.dto';
import { UpdatePartsOfSpeechDto } from './dto/update-parts-of-speech.dto';

@Injectable()
export class PartsOfSpeechService {
  create(createPartsOfSpeechDto: CreatePartsOfSpeechDto) {
    return 'This action adds a new partsOfSpeech';
  }

  findAll() {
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
