import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  Put,
  Head,
  NotFoundException,
  ValidationPipe,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  findAll(@Query('filter') filter: string) {
    if (!filter) {
      return this.taskService.getAll();
    } else {
      const filterFunction = (value: Task) => value.title.includes(filter);
      return this.taskService.getAll(filterFunction);
    }
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    try {
      return this.taskService.getById(id);
    } catch (e) {
      throw new NotFoundException(`${e}`);
    }
  }

  @Post()
  create(@Body(new ValidationPipe()) createTask: CreateTaskDto) {
    return this.taskService.create(createTask);
  }

  @Put(':id')
  change(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTask: CreateTaskDto,
  ) {
    try {
      return this.taskService.update(id, updateTask);
    } catch (e) {
      throw new NotFoundException(`${e}`);
    }
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTask: UpdateTaskDto,
  ) {
    try {
      return this.taskService.update(id, updateTask);
    } catch (e) {
      throw new NotFoundException(`${e}`);
    }
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    try {
      return this.taskService.delete(id);
    } catch (e) {
      throw new NotFoundException(`${e}`);
    }
  }

  @Head()
  check() {
    this.taskService.getAll();
  }
}
