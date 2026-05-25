import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { FirebaseAuthGuard } from './firebase-auth.guard';
import { FirebaseTokenGuard } from './firebase-token.guard';
import { RolesGuard } from './roles.guard';

@Module({
  controllers: [AuthController],
  providers: [AuthService, FirebaseAuthGuard, FirebaseTokenGuard, RolesGuard],
  exports: [AuthService, FirebaseAuthGuard, FirebaseTokenGuard, RolesGuard],
})
export class AuthModule {}
