import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { AuthService } from './auth.service';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(
    private firebase: FirebaseService,
    private auth: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split('Bearer ')[1];

    if (!token) throw new UnauthorizedException('No token provided');

    const decoded = await this.firebase.verifyToken(token).catch(() => {
      throw new UnauthorizedException('Invalid or expired token');
    });

    const user = await this.auth.findByFirebaseUidOrThrow(decoded.uid);
    if (!user.active) throw new UnauthorizedException('Account is disabled');

    request.user = user;
    return true;
  }
}
