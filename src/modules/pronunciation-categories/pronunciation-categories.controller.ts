import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PronunciationCategoriesService } from './pronunciation-categories.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';

@Controller('pronunciation-categories')
export class PronunciationCategoriesController {
  constructor(private readonly pronunciationCategoriesService: PronunciationCategoriesService) {}

  @Post()
  create(@Body() createPronunciationCategoryDto: CreatePronunciationCategoryDto) {
    return this.pronunciationCategoriesService.create(createPronunciationCategoryDto);
  }

  @Get()
  findAll() {
    return this.pronunciationCategoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pronunciationCategoriesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePronunciationCategoryDto: UpdatePronunciationCategoryDto) {
    return this.pronunciationCategoriesService.update(+id, updatePronunciationCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pronunciationCategoriesService.remove(+id);
  }
}
