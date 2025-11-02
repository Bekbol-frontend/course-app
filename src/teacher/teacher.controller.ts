import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Controller('teacher')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) { }

  @Get()
  findAll() {
    return this.teacherService.findAll()
  }

  @Get(":id")
  findById(@Param("id") id: string) {
    return this.teacherService.findById(+id)
  }

  @Post()
  create(@Body() dto: CreateTeacherDto) {
    return this.teacherService.create(dto)
  }

}
