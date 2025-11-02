import { IsArray, IsInt, IsOptional, IsString, Length, Min } from "class-validator";

export class UpdateTeacherDto {
    @IsOptional()
    @IsString()
    @Length(2, 255)
    fullName?: string

    @IsOptional()
    @IsInt()
    @Min(18)
    age?: number


    @IsOptional()
    @IsArray()
    @IsInt({ each: true })
    courseIds?: number[]
}