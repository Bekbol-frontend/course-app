import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCourseEnrollment } from './dto/create-course-enrollment.dto';
import { connect } from 'http2';
import { UpdateCourseEnrollment } from './dto/update-course-enrollment.dto';

@Injectable()
export class CourseEnrollmentService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        try {
            return await this.prisma.courseEnrollment.findMany({
                include: {
                    course: true,
                    student: true
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error")
        }
    }

    async findById(id: number) {
        try {
            const courseEnrollment = await this.prisma.courseEnrollment.findUnique({
                where: {
                    id
                },
                include: {
                    course: true,
                    student: true
                }
            })

            if (!courseEnrollment) throw new NotFoundException("Bunday enrollment joq!")

            return courseEnrollment
        } catch (error) {
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

    async create(dto: CreateCourseEnrollment) {
        try {
            return await this.prisma.courseEnrollment.create({
                data: {
                    progress: dto.progress,
                    certificate: dto.certificate,
                    course: {
                        connect: {
                            id: dto.courseId
                        }
                    },
                    student: {
                        connect: {
                            id: dto.studentId
                        }
                    }
                }
            })
        } catch (error) {
            throw new InternalServerErrorException("Server error")
        }
    }


    async update(id: number, dto: UpdateCourseEnrollment) {
        try {
            const courseEnrollment = await this.prisma.courseEnrollment.findUnique({
                where: {
                    id
                },
                include: {
                    course: true,
                    student: true
                }
            })

            if (!courseEnrollment) throw new NotFoundException("Bunday enrollment joq!")

            return await this.prisma.courseEnrollment.update({
                where: { id },
                data: {
                    progress: dto.progress,
                    certificate: dto.certificate,
                    student: dto.studentId ? {
                        connect: {
                            id: dto.studentId
                        }
                    } : undefined,
                    course: dto.courseId ? {
                        connect: {
                            id: dto.courseId
                        }
                    } : undefined
                },
                include: {
                    course: true,
                    student: true
                }
            })
        } catch (error) {
            console.log(error)
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

    async delete(id: number) {
        try {
            const courseEnrollment = await this.prisma.courseEnrollment.findUnique({
                where: {
                    id
                },
                include: {
                    course: true,
                    student: true
                }
            })

            if (!courseEnrollment) throw new NotFoundException("Bunday enrollment joq!")

            return await this.prisma.courseEnrollment.delete({
                where: { id }
            })
        } catch (error) {
            if (error instanceof NotFoundException) throw error

            throw new InternalServerErrorException("Server error")
        }
    }

}
