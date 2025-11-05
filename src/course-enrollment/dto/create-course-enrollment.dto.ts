import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, Min } from "class-validator";

export class CreateCourseEnrollment {
    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    progress: number;

    @IsBoolean()
    @IsOptional()
    certificate?: boolean;

    @IsInt()
    @IsNotEmpty()
    @Min(1)
    studentId: number
    
    @IsInt()
    @IsNotEmpty()
    @Min(1)
    courseId: number
}