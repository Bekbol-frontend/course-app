import { Role } from "@prisma/client";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, IsUrl, Length } from "class-validator";

export class CreateUserDto {
    @IsString()
    @Length(2, 255)
    @IsNotEmpty()
    name: string

    @IsEmail()
    @IsNotEmpty()
    email: string

    @IsEnum(Role)
    role: Role

    @IsString()
    @Length(2, 255)
    @IsNotEmpty()
    bio: string

    @IsOptional()
    @IsString()
    @IsUrl()
    avatarUrl?: string
}