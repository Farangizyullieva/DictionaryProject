import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { Crypt } from '../../common/Infrastructure/Lib/Crypt';
import { Token } from '../../common/Infrastructure/Lib/Token';
import { IPayload } from '../../common/Interface/IPayload.interface';
import { successRes } from '../../common/helper/success-response';

import type { Response } from 'express';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) { }

    async signin(username: string, password: string, res: Response,) {
        const user = await this.prisma.users.findUnique({
            where: { username },
         
            include: {
                userRoles: {
                    include: {
                        role: true,
                    },
                },
            },
        });
        console.log('USER:', user);

        if (!user) {
            throw new UnauthorizedException('Username yoki parol noto‘g‘ri');
            
        }
        

        const isPasswordValid = await Crypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Username yoki parol noto‘g‘ri');
        }

        const role = user.userRoles[0]?.role.title;

        if (!role) {
            throw new UnauthorizedException('Foydalanuvchiga rol biriktirilmagan');
        }

        const payload: IPayload = {
            sub: user.id,
            role,
        };

        const { accessToken, refreshToken } = await Token.getToken(payload);

        Token.setCookie(res, accessToken, refreshToken);

        const { password: _, ...safeUser } = user;

        return successRes({ user: safeUser, }, 200,);
    }

    async refreshToken(refreshToken: string, res: Response) {
        const verifiedData = await Token.verifyToken(refreshToken, 'refresh');

        const user = await this.prisma.users.findUnique({
            where: {
                id: verifiedData.sub,
            },
            include: {
                userRoles: {
                    include: {
                        role: true,
                    },
                },
            },
        });

        if (!user) {
            throw new UnauthorizedException('Foydalanuvchi topilmadi');
        }

        const role = user.userRoles[0]?.role.title;

        if (!role) {
            throw new UnauthorizedException('Foydalanuvchiga rol biriktirilmagan');
        }

        const payload: IPayload = {
            sub: user.id,
            role,
        };

        const { accessToken } = await Token.getToken(payload);

        Token.setCookie(res, accessToken);

        const { password: _, ...safeUser } = user;

        return successRes(
            {
                user: safeUser,
            },
            200,
        );
    }
    async signOut(res: Response) {
       Token.clearCookie(res);
       return successRes({
        message: 'Tizimdan muvaffaqiyatli chiqildi',
  });
}
}