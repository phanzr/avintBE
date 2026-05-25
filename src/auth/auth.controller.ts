import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { User } from '@prisma/client';
import { AuthService } from './auth.service';
import { FirebaseAuthGuard } from './firebase-auth.guard';
import { FirebaseTokenGuard } from './firebase-token.guard';
import { CurrentUser } from './current-user.decorator';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // After Firebase signup: token is valid but user doesn't exist in DB yet.
  // FirebaseTokenGuard only verifies the token; it does NOT require a DB user.
  @UseGuards(FirebaseTokenGuard)
  @Post('register')
  register(@Body() dto: CreateUserDto, @Req() req: Request) {
    const firebase = req['firebaseUser'] as DecodedIdToken;
    // Use UID and email from the verified token — never trust the request body for these
    return this.auth.createUser({ ...dto, id: firebase.uid, email: firebase.email! });
  }

  @UseGuards(FirebaseAuthGuard)
  @Get('me')
  me(@CurrentUser() user: User) {
    return user;
  }
}
