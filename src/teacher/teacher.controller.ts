import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';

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

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateTeacherDto) {
    return this.teacherService.update(+id, dto)
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.teacherService.delete(+id)
  }

}
