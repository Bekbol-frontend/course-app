import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { Role } from '@prisma/client';
import { UpdateTeacherDto } from './dto/update-teacher.dto';

@Injectable()
export class TeacherService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        try {
            return await this.prisma.teacher.findMany({
                include: {
                    user: true,
                    courses: true
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error")
        }
    }

    async findById(id: number) {
        try {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id },
                include: {
                    user: true,
                    courses: true
                }
            })

            if (!teacher) throw new NotFoundException("Teacher not!");

            return teacher

        } catch (error) {
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }


    async create(dto: CreateTeacherDto) {
        try {
            const user = await this.prisma.user.findUnique({ where: { id: dto.userId } })

            if (!user) throw new NotFoundException("Not user!");
            if (user.role !== Role.TEACHER) throw new BadRequestException("Role tura kelmeydi bunin sabaq beriwge huqiqi joq!")

            return await this.prisma.teacher.create({
                data: {
                    fullName: dto.fullName,
                    age: dto.age,
                    user: {
                        connect: {
                            id: dto.userId
                        }
                    },
                    courses: dto.courseIds && dto.courseIds.length ? {
                        connect: dto.courseIds.map(id => ({ id }))
                    } : undefined
                }
            })

        } catch (error) {
            if (error instanceof NotFoundException || error instanceof BadRequestException) {
                throw error
            }

            throw new InternalServerErrorException("Server error")
        }
    }

    async update(id: number, dto: UpdateTeacherDto) {
        try {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id }
            })

            if (!teacher) throw new NotFoundException("Teacher not!");

            return await this.prisma.teacher.update({
                where: { id },
                data: {
                    fullName: dto.fullName,
                    age: dto.age,
                    courses: dto.courseIds && dto.courseIds.length ? {
                        set: dto.courseIds.map(id => ({ id }))
                    } : undefined
                }
            })

        } catch (error) {
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

    async delete(id: number) {
        try {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id },
                include: {
                    user: true,
                    courses: true
                }
            })

            if (!teacher) throw new NotFoundException("Teacher not!");

            return await this.prisma.teacher.delete({ where: { id } })

        } catch (error) {
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

}
