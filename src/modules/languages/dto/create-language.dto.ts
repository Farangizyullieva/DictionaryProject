import { IsNotEmpty, IsString } from "class-validator";

export class CreateLanguageDto {


    @IsString()
    @IsNotEmpty()
    title!: string;
    
    @IsString()
    @IsNotEmpty()
    native_title!: string;


  @IsString()
  @IsNotEmpty()
  short_code!: string;

}
