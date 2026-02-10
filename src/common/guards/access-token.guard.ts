import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class RefeshTokenGuard extends AuthGuard('jwt-access-token') {}
