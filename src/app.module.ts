import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { TeacherModule } from './teacher/teacher.module';
import { CourseModule } from './course/course.module';
import { StudentModule } from './student/student.module';

@Module({
  imports: [PrismaModule, UserModule, TeacherModule, CourseModule, StudentModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
