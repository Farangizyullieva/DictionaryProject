import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLanguageDto } from './dto/create-language.dto';
import { PrismaService } from '../../config/database/prisma.service';
import { successRes } from '../../common/helper/success-response';
import { AllExceptionsFilter } from '../../common/filter/all-exception.filter';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { handlePrismaError } from '../../common/Infrastructure/Lib/PrismaError';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma : PrismaService) {}

  async create (languageDto : CreateLanguageDto) {
    const {native_title, title, short_code } = languageDto

    const existsLanguage = await this.prisma.languages.findFirst({
    where: {  OR: [  { short_code },  { title }, { native_title },  ],  }, });
    if (existsLanguage) {
      throw new ConflictException('Bu til allaqachon mavjud')
    }
    const language = await this.prisma.languages.create({
      data: {title, native_title, short_code}
    }); 
    return successRes(language, 201)
 
  }

   async findAll() {
   const languages = await this.prisma.languages.findMany({
  include: {
    partsOfSpeeches: true,
    relationRules: true,
    pronunciationCategories: true,
    propertyCategories: true,
    domains: true,
    sourceDictionaries: true,
    targetDictionaries: true,
  },
}); 
  return successRes(languages)
   
  }

  async findOne(id: number) {
    const language = await this.prisma.languages.findUnique({
      where : {id}
    })
    if (!language) {
      throw new NotFoundException('Bunday til topilmadi')
    }
     return successRes(language, 200)
  }

  async update(id: number, updateLanguageDto : UpdateLanguageDto) {
    await this.findOne (id)
   try {
      const language = await this.prisma.languages.update({
        where: { id },
        data: updateLanguageDto,
      });

      return successRes(language);
    } catch (error) {
      handlePrismaError(error)
    }
  }
  
  async remove(id: number) {
    await this.findOne(id)
    const language = await this.prisma.languages.delete({where : {id}})

    return successRes({message : 'Til ochirildi'}, 200)
  }
}
