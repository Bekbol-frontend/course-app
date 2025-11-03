import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) { }

  @Get()
  findAll() {
    return this.courseService.findAll()
  }

  @Get(":id")
  findById(@Param("id") id: string) {
    return this.courseService.findById(+id)
  }

  @Post()
  create(@Body() dto: CreateCourseDto) {
    return this.courseService.create(dto)
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateCourseDto) {
    return this.courseService.update(+id, dto)
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.courseService.delete(+id)
  }
}
