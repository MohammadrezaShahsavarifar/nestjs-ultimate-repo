import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { User } from '../database/ORM/typeOrm/entities/user.entity';
import { RefreshToken } from '../database/ORM/typeOrm/entities/refresh-token.entity';
import { Role } from '../database/ORM/typeOrm/entities/role.entity';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([User, RefreshToken, Role]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRES_IN') || '1h',
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    JwtStrategy, 
    LocalStrategy,
    {
      provide: 'AUTH_OPTIONS',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        jwtSecret: configService.getOrThrow<string>('JWT_SECRET'),
        jwtExpiresIn: configService.get('JWT_EXPIRES_IN') || '1h',
        refreshSecret: configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
        refreshTokenExpiresIn: configService.get<number>(
          'JWT_REFRESH_TOKEN_TTL_SECONDS',
          7 * 24 * 60 * 60,
        ),
      }),
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}