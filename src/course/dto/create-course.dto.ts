import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateCourseDto {
    @IsString()
    @Length(2, 255)
    @IsNotEmpty()
    title: string
}