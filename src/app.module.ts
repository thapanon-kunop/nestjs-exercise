import { Module } from '@nestjs/common';
import { BookModule } from './book/book.module';
import { TaskModule } from './task/task.module';

@Module({
  imports: [BookModule, TaskModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
