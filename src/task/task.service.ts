import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TaskService {
  private data: Task[] = [];
  private current_index = 0;

  getAll(filter?: (value: Task, index: number, array: Task[]) => boolean) {
    const result = filter ? this.data.filter(filter) : this.data;
    return result;
  }

  getById(id: number) {
    const index = this.data.findIndex((task) => task.id === id);
    if (index === -1) throw new Error(`Not found id ${id} in the data`);

    return this.data[index];
  }

  create(task_props: CreateTaskDto) {
    if (!task_props.status) task_props.status = 'PENDING';
    const id = this.current_index++;
    const newData = { id, ...task_props };

    this.data.push(newData);
    return newData;
  }

  delete(id: number) {
    const index = this.data.findIndex((task) => task.id === id);
    if (index === -1) throw new Error(`Not found id ${id} in the data`);

    const result = this.data.splice(index, 1);
    return result;
  }

  update(id: number, new_data: UpdateTaskDto) {
    const index = this.data.findIndex((task) => task.id === id);
    if (index === -1) throw new Error(`Not found id ${id} in the data`);

    this.data[index] = { ...this.data[index], ...new_data };
    return this.data[index];
  }
}
