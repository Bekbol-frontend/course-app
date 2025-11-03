import { IsInt, IsNotEmpty, IsString, Length } from "class-validator"

export class CreateStudentDto {
    @IsString()
    @IsNotEmpty()
    @Length(5, 255)
    fullName: string

    @IsString()
    @IsNotEmpty()
    phone: string

    @IsNotEmpty()
    @IsInt()
    userId: number
}