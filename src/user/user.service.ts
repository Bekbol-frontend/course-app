import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        try {
            return await this.prisma.user.findMany({
                include: {
                    profile: true,
                    student: true,
                    teacher: true
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error", error)
        }
    }

    async findById(id: number) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { id }, include: {
                    profile: true,
                    student: true,
                    teacher: true
                }
            })

            if (!user) throw new NotFoundException("Not user!")

            return user

        } catch (error) {
            if (error.status === 404) throw new NotFoundException("Not user!")

            throw new InternalServerErrorException("Server error", error)
        }
    }


    async create(dto: CreateUserDto) {
        try {
            return this.prisma.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    role: dto.role,
                    profile: {
                        create: {
                            bio: dto.bio,
                            avatarUrl: dto.avatarUrl
                        }
                    }
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error", error)
        }

    }

    async update(id: number, dto: UpdateUserDto) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { id }
            })

            if (!user) throw new NotFoundException("Not user!")

            return await this.prisma.user.update({
                where: { id },
                data: dto,
            })

        } catch (error) {
            if (error.status === 404) throw new NotFoundException("Not user!")

            throw new InternalServerErrorException("Server error", error)
        }
    }

    async delete(id: number) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { id }
            })

            if (!user) throw new NotFoundException("Not user!")

            return await this.prisma.user.delete({
                where: { id }
            })

        } catch (error) {
            if (error.status === 404) throw new NotFoundException("Not user!")

            throw new InternalServerErrorException("Server error", error)
        }
    }


}
