import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPhoneNumber, IsString} from 'class-validator';

export class SignInDto {

    @IsString()
      @IsNotEmpty()
      username!: string


    @IsString()
     @IsNotEmpty()
      password!: string;


   
      

}