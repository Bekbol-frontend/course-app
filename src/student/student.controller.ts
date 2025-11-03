import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  @Get()
  findAll() {
    return this.studentService.findAll()
  }

  @Get(":id")
  findById(@Param("id") id: string) {
    return this.studentService.findById(+id)
  }

  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.create(dto)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateStudentDto) {
    return this.studentService.update(+id, dto)
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.studentService.delete(+id)
  }
}
