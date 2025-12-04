import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument, UserRole } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: CreateUserDto) {
    const passwordHash = await bcrypt.hash(dto.password, 10);

    const created = new this.userModel({
      name: dto.name,
      email: dto.email,
      passwordHash,
      role: (dto.role as UserRole) ?? UserRole.USER,
    });

    const user = await created.save();
    return this.toSafeUser(user);
  }

  async findAll() {
    const users = await this.userModel.find().lean();
    return users.map(this.toSafeUser);
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).lean();
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return this.toSafeUser(user);
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec(); // aqui pode devolver passwordHash (pro AuthService)
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.userModel.findById(id);
    if (!user) throw new NotFoundException('Usuário não encontrado');

    if (dto.name) user.name = dto.name;
    if (dto.email) user.email = dto.email.toLowerCase();
    if (dto.role) user.role = dto.role as UserRole;
    if (dto.password) {
      user.passwordHash = await bcrypt.hash(dto.password, 10);
    }

    const updated = await user.save();
    return this.toSafeUser(updated.toObject());
  }

  async remove(id: string) {
    const res = await this.userModel.findByIdAndDelete(id);
    if (!res) throw new NotFoundException('Usuário não encontrado');
    return { deleted: true };
  }

  private toSafeUser = (user: any) => {
    const { passwordHash, __v, ...rest } = user;
    return rest;
  };
}
