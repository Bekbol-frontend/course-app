import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CourseEnrollmentService } from './course-enrollment.service';
import { CreateCourseEnrollment } from './dto/create-course-enrollment.dto';
import { UpdateCourseEnrollment } from './dto/update-course-enrollment.dto';

@Controller('course-enrollment')
export class CourseEnrollmentController {
  constructor(private readonly courseEnrollmentService: CourseEnrollmentService) { }

  @Get()
  findAll() {
    return this.courseEnrollmentService.findAll()
  }

  @Get(":id")
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.courseEnrollmentService.findById(id)
  }

  @Post()
  create(@Body() dto: CreateCourseEnrollment) {
    return this.courseEnrollmentService.create(dto)
  }

  @Patch(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateCourseEnrollment) {
    return this.courseEnrollmentService.update(id, dto)
  }

  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.courseEnrollmentService.delete(id)
  }

}
