import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { TeacherModule } from './teacher/teacher.module';
import { CourseModule } from './course/course.module';
import { StudentModule } from './student/student.module';
import { CourseEnrollmentModule } from './course-enrollment/course-enrollment.module';

@Module({
  imports: [PrismaModule, UserModule, TeacherModule, CourseModule, StudentModule, CourseEnrollmentModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
