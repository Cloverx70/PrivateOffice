import { Body, Controller, Get, Post, Query, Res } from '@nestjs/common';
import { UserService } from './User.service';
import { addNewUserDto } from './dtos/addNewUser.dto';
import { Response } from 'express';

@Controller('User')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @Post('add-User')
  async addNewUser(@Res() Res: Response, @Body() NewUserDto: addNewUserDto) {
    console.log(NewUserDto);
    const res = await this.UserService.addNewUser(NewUserDto);

    return Res.status(200).json(res);
  }

  @Get('get-all-Users')
  async getAllUsers(@Res() Res: Response, @Query('pattern') pattern: string) {
    const res = await this.UserService.getUsersBySearch(pattern);
    return Res.status(200).json(res);
  }
}
