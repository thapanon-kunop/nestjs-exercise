import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';

import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.bookService.create(createBookDto);
  }

  @Get()
  findAll() {
    return this.bookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const result = this.bookService.findOne(+id);
    if (result) {
      return result;
    } else {
      throw new NotFoundException(`Not found id ${id}`);
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    const result = this.bookService.update(+id, updateBookDto);
    if (result) {
      return result;
    } else {
      throw new NotFoundException(`Not found id ${id}`);
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const result = this.bookService.remove(+id);
    if (result) {
      return result;
    } else {
      throw new NotFoundException(`Not found id ${id}`);
    }
  }
}
