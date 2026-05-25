import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

// Lighter guard used ONLY for /auth/register:
// verifies the Firebase token but does NOT require a DB user to exist yet.
// Attaches the decoded Firebase token to request.firebaseUser instead of request.user.
@Injectable()
export class FirebaseTokenGuard implements CanActivate {
  constructor(private firebase: FirebaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split('Bearer ')[1];

    if (!token) throw new UnauthorizedException('No token provided');

    const decoded = await this.firebase.verifyToken(token).catch(() => {
      throw new UnauthorizedException('Invalid or expired token');
    });

    request.firebaseUser = decoded;
    return true;
  }
}
