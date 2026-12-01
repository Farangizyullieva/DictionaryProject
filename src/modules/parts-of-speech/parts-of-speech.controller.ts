import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PartsOfSpeechService } from './parts-of-speech.service';
import { CreatePartsOfSpeechDto } from './dto/create-parts-of-speech.dto';
import { UpdatePartsOfSpeechDto } from './dto/update-parts-of-speech.dto';

@Controller('parts-of-speech')
export class PartsOfSpeechController {
  constructor(private readonly partsOfSpeechService: PartsOfSpeechService) {}

  @Post()
  create(@Body() createPartsOfSpeechDto: CreatePartsOfSpeechDto) {
    return this.partsOfSpeechService.create(createPartsOfSpeechDto);
  }

  @Get()
  findAll() {
    return this.partsOfSpeechService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partsOfSpeechService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePartsOfSpeechDto: UpdatePartsOfSpeechDto) {
    return this.partsOfSpeechService.update(+id, updatePartsOfSpeechDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.partsOfSpeechService.remove(+id);
  }
}
