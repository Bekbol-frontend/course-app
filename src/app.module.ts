import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { TeacherModule } from './teacher/teacher.module';

@Module({
  imports: [PrismaModule, UserModule, TeacherModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
