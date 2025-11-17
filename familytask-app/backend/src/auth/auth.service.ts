import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(email: string, password: string): Promise<any> {
    // TODO: Implement database lookup
    // For now, return mock user
    const user = {
      id: '1',
      email: email,
      name: 'Test User',
      role: 'parent',
    };

    // TODO: Validate password with bcrypt
    // const isPasswordValid = await bcrypt.compare(password, user.hashedPassword);
    // if (!isPasswordValid) throw new UnauthorizedException();

    return user;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async register(email: string, password: string, name: string) {
    // TODO: Implement user registration with database
    // const hashedPassword = await bcrypt.hash(password, 10);
    // Create user in database
    
    return {
      message: 'User registered successfully',
      user: {
        email,
        name,
      },
    };
  }
}

