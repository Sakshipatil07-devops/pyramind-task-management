import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { GuestLoginDto } from './dto/guest-login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

const AVATAR_COLORS = [
  '#F97066',
  '#F79009',
  '#7A5AF8',
  '#12B76A',
  '#2E90FA',
  '#EE46BC',
  '#0BA5EC',
];

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async loginAsGuest(dto: GuestLoginDto) {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const fullName = dto.displayName?.trim() || `Guest ${suffix}`;
    const username = `guest_${suffix}_${Date.now().toString(36)}`;
    const avatarColor =
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

    const user = this.usersRepo.create({
      fullName,
      username,
      email: null,
      title: null,
      avatarColor,
      isGuest: true,
    });
    await this.usersRepo.save(user);

    return this.buildSession(user);
  }

  async getProfile(userId: string) {
    return this.usersRepo.findOneByOrFail({ id: userId });
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.usersRepo.findOneByOrFail({ id: userId });
    if (dto.fullName !== undefined) user.fullName = dto.fullName;
    if (dto.title !== undefined) user.title = dto.title;
    return this.usersRepo.save(user);
  }

  private async buildSession(user: User) {
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      username: user.username,
    });

    return { accessToken, user };
  }
}
