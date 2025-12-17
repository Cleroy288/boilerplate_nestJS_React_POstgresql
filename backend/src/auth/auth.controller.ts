import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  Res,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { loginUser } from './login';
import { registerUser, isRegisterError } from './register';
import { SessionService } from '../session';

@Controller('auth')
export class AuthController {
  constructor(private readonly sessionService: SessionService) {}

  @Post('login')
  async handleLogin(
    @Body() body: { email: string; password: string },
    @Res() res: Response,
  ): Promise<void> {
    const username = await loginUser(body.email, body.password);

    if (!username) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    // Create session using session service
    const sessionID = this.sessionService.createSession(username);

    // Set cookies
    res.cookie('username', username, {
      httpOnly: false,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.cookie('sessionID', sessionID, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({ username, sessionID });
  }

  @Post('register')
  async handleRegister(
    @Body()
    body: {
      email: string;
      password: string;
      confirmPassword: string;
      name: string;
    },
    @Res() res: Response,
  ): Promise<void> {
    const result = await registerUser(
      body.email,
      body.password,
      body.confirmPassword,
      body.name,
    );

    if (isRegisterError(result)) {
      const status =
        result.type === 'password_mismatch'
          ? HttpStatus.BAD_REQUEST
          : HttpStatus.CONFLICT;
      throw new HttpException(result.message, status);
    }

    // Create session using session service
    const sessionID = this.sessionService.createSession(result.username);

    // Set cookies
    res.cookie('username', result.username, {
      httpOnly: false,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.cookie('sessionID', sessionID, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({ username: result.username, sessionID });
  }

  @Get('validate')
  handleValidate(@Req() req: Request, @Res() res: Response): void {
    const sessionID = req.cookies?.sessionID as string | undefined;

    if (!sessionID) {
      throw new HttpException('No session', HttpStatus.UNAUTHORIZED);
    }

    const session = this.sessionService.validateSession(sessionID);

    if (!session) {
      // Clear invalid cookies
      res.clearCookie('username');
      res.clearCookie('sessionID');
      throw new HttpException('Invalid session', HttpStatus.UNAUTHORIZED);
    }

    res.json({ username: session.username, sessionID: session.sessionID });
  }

  @Post('logout')
  handleLogout(@Req() req: Request, @Res() res: Response): void {
    const sessionID = req.cookies?.sessionID as string | undefined;

    if (sessionID) {
      this.sessionService.deleteSession(sessionID);
    }

    // Clear cookies
    res.clearCookie('username');
    res.clearCookie('sessionID');

    res.json({ success: true });
  }
}
