import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { Role } from '@prisma/client';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        try {
            return await this.prisma.student.findMany({
                include: {
                    user: true,
                    courseEnrollments: true
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error")
        }
    }

    async findById(id: number) {
        try {
            const student = await this.prisma.student.findUnique({
                where: { id },
                include: {
                    user: true,
                    courseEnrollments: true
                }
            })

            if (!student) throw new NotFoundException("Not student!")

            return student

        } catch (error) {

            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

    async create(dto: CreateStudentDto) {
        try {

            const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
            if (!user) throw new NotFoundException("Bunday user joq!!!")
            if (user.role !== Role.STUDENT) throw new BadRequestException("Bul student emes!!!")

            const student = await this.prisma.student.findUnique({ where: { phone: dto.phone } })
            if (student) throw new BadRequestException("Bunday nomer bar bul Adam bazada bar!!!")

            return await this.prisma.student.create({
                data: {
                    fullName: dto.fullName,
                    phone: dto.phone,
                    user: {
                        connect: {
                            id: dto.userId
                        }
                    }
                }
            })
        } catch (error) {
            console.log(error);

            if (error instanceof BadRequestException || error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")

        }
    }

    async update(id: number, dto: UpdateStudentDto) {
        try {
            const student = await this.prisma.student.findUnique({
                where: { id },
                include: {
                    user: true,
                    courseEnrollments: true
                }
            })

            if (!student) throw new NotFoundException("Not student!")

            return await this.prisma.student.update({
                where: { id },
                data: dto
            })

        } catch (error) {
            if (error.code === 'P2002') throw new BadRequestException("Bul nomerli paydalaniwshi student bar basqa nomer qosin conflict bolip qaladi!!!!")

            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

    async delete(id: number) {
        try {
            const student = await this.prisma.student.findUnique({
                where: { id },
                include: {
                    user: true,
                    courseEnrollments: true
                }
            })

            if (!student) throw new NotFoundException("Not student!")

            return await this.prisma.student.delete({ where: { id } })
        } catch (error) {

            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }
}
