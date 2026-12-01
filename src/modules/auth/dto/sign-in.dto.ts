import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPhoneNumber, IsString} from 'class-validator';

export class SignInDto {

     @ApiProperty({
        type : String , 
        example : 'Farangiz'


    })

       @IsString()
      @IsNotEmpty()
      username!: string

    @ApiProperty({
        type : String , 
        example : '+998770045822'


    })
     @IsPhoneNumber('UZ')
     @IsNotEmpty()
      phone!: string;


   
      

}