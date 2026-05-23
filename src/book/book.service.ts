import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';

@Injectable()
export class BookService {
  private books: Book[] = [];

  create(createBookDto: CreateBookDto) {
    const id = this.books.length + 1;
    this.books.push({ id, ...createBookDto });
    return id;
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    return this.books.find((book) => book.id === id);
  }

  update(id: number, updateBookDto: UpdateBookDto): Book | undefined {
    const index = this.books.findIndex((book) => book.id === id);
    if (index === -1) return undefined;

    this.books[index] = { ...this.books[index], ...updateBookDto };
    return this.books[index];
  }

  remove(id: number) {
    const index = this.books.findIndex((book) => book.id === id);
    if (index === -1) return undefined;

    const [book] = this.books.splice(index, 1);
    return book;
  }
}
