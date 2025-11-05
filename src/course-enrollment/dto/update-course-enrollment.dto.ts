import { IsBoolean, IsInt, IsNumber, IsOptional, Min } from "class-validator";

export class UpdateCourseEnrollment {
    @IsOptional()
    @IsNumber()
    @Min(0)
    progress?: number;

    @IsOptional()
    @IsBoolean()
    @IsOptional()
    certificate?: boolean;

    @IsOptional()
    @IsInt()
    @Min(1)
    studentId?: number

    @IsOptional()
    @IsInt()
    @Min(1)
    courseId?: number
}