import { IsOptional, IsString, Length } from "class-validator"

export class UpdateStudentDto {
    @IsOptional()
    @IsString()
    @Length(5, 255)
    fullName?: string

    @IsOptional()
    @IsString()
    phone?: string
}