import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(
    private readonly usersService: UsersService,
  ) {}

  // GET
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // POST
  @Post()
  create(@Body() user: any) {
    return this.usersService.create(user);
  }

  // PUT
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateUser: any,
  ) {

    return this.usersService.update(
      Number(id),
      updateUser,
    );
  }

  // DELETE
  @Delete(':id')
  remove(@Param('id') id: string) {

    return this.usersService.remove(
      Number(id),
    );
  }
}