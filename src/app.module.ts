import { Module } from '@nestjs/common';
import { PrismaModule } from './config/database/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { PronunciationsModule } from './modules/pronunciations/pronunciations.module';
import { PronunciationCategoriesModule } from './modules/pronunciation-categories/pronunciation-categories.module';
import { ExamplesModule } from './modules/examples/examples.module';
import { MeaningsModule } from './modules/meanings/meanings.module';
import { WordsModule } from './modules/words/words.module';
import { DictionariesModule } from './modules/dictionaries/dictionaries.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PropertyCategoriesModule } from './modules/property-categories/property-categories.module';
import { PartsOfSpeechModule } from './modules/parts-of-speech/parts-of-speech.module';
import { LanguagesModule } from './modules/languages/languages.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { RolesModule } from './modules/roles/roles.module';
import {ConfigModule} from '@nestjs/config'
import { AuthModule } from './modules/auth/auth.module';
@Module({

  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    
    
    PrismaModule, 
    UsersModule,
     RolesModule, 
     PermissionsModule,
      LanguagesModule, 
      PartsOfSpeechModule, 
      PropertyCategoriesModule, 
      PropertiesModule, 
      DictionariesModule,
       WordsModule,
        MeaningsModule,
         ExamplesModule, 
         PronunciationCategoriesModule, 
         PronunciationsModule, AuthModule],
})

export class AppModule { }
