import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MeaningsService } from './meanings.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';

@Controller('meanings')
export class MeaningsController {
  constructor(private readonly meaningsService: MeaningsService) {}

  @Post()
  create(@Body() createMeaningDto: CreateMeaningDto) {
    return this.meaningsService.create(createMeaningDto);
  }

  @Get()
  findAll() {
    return this.meaningsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.meaningsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMeaningDto: UpdateMeaningDto) {
    return this.meaningsService.update(+id, updateMeaningDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.meaningsService.remove(+id);
  }
}
