import { IsArray, IsInt, IsNotEmpty, IsOptional, IsString, Length, Min } from "class-validator";

export class CreateTeacherDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 255)
    fullName: string

    @IsInt()
    @Min(18)
    @IsNotEmpty()
    age: number

    @IsInt()
    @Min(1)
    @IsNotEmpty()
    userId: number

    @IsOptional()
    @IsArray()
    @IsInt({ each: true })
    courseIds?: number[]
}