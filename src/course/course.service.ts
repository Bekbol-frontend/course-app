import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        try {
            return await this.prisma.course.findMany({
                include: {
                    courseEnrollments: true,
                    teacher: true
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server")
        }
    }

    async findById(id: number) {
        try {
            const course = await this.prisma.course.findUnique({
                where: {
                    id
                },
                include: {
                    courseEnrollments: true,
                    teacher: true
                }
            })

            if (!course) throw new NotFoundException("Not course!")

            return course
        } catch (error) {

            if (error instanceof NotFoundException) {
                throw error
            }

            throw new InternalServerErrorException("Server")
        }
    }

    async create(dto: CreateCourseDto) {
        try {
            const course = await this.prisma.course.findUnique({
                where: { title: dto.title }
            })

            if (course?.title === dto.title) throw new BadRequestException("Bunday course bar!")

            return await this.prisma.course.create({
                data: dto
            })
        } catch (error) {
            if (error instanceof BadRequestException || error instanceof BadRequestException) throw error

            throw new InternalServerErrorException("Server")
        }
    }

    async update(id: number, dto: UpdateCourseDto) {
        try {
            const course = await this.prisma.course.findUnique({
                where: {
                    id
                },
                include: {
                    courseEnrollments: true,
                    teacher: true
                }
            })

            if (!course) throw new NotFoundException("Not course!")

            return await this.prisma.course.update({
                where: { id },
                data: dto
            })
        } catch (error) {

            if (error instanceof NotFoundException) {
                throw error
            }

            if (error.code === "P2002") {
                throw new BadRequestException("Bunday course atalmasi bar basqa title berin!!!")
            }


            throw new InternalServerErrorException("Server")
        }
    }

    async delete(id: number) {
        try {
            const course = await this.prisma.course.findUnique({
                where: {
                    id
                },
                include: {
                    courseEnrollments: true,
                    teacher: true
                }
            })

            if (!course) throw new NotFoundException("Not course!")

            return await this.prisma.course.delete({
                where: { id }
            })
        } catch (error) {

            if (error instanceof NotFoundException) {
                throw error
            }

            throw new InternalServerErrorException("Server")
        }
    }

}
