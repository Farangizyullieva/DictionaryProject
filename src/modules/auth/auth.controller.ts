import {
    Body,
    Controller,
    Post,
    Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('signin')
    async signin(
        @Body('username') username: string,
        @Body('password') password: string,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.signin(username, password, res);
    }

    @Post('refresh')
    async refreshToken(
        @Body('refreshToken') refreshToken: string,
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.refreshToken(refreshToken, res);
    }

    @Post('signout')
    async signOut(
        @Res({ passthrough: true }) res: Response,
    ) {
        return this.authService.signOut(res);
    }
}