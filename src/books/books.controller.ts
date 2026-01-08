import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { BooksService, Book } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getAllBooks(): Book[] {
    return this.booksService.getAllBooks();
  }

  @Get(':id')
  getBookById(@Param('id') id: string): Book | undefined {
    return this.booksService.getBookById(+id);
  }

  @Post()
  createBook(@Body() book: Omit<Book, 'id'>): Book {
    return this.booksService.createBook(book);
  }

  @Put(':id')
  updateBook(@Param('id') id: string, @Body() book: Omit<Book, 'id'>): Book | undefined {
    return this.booksService.updateBook(+id, book);
  }

  @Delete(':id')
  deleteBook(@Param('id') id: string): { message: string } {
    const success = this.booksService.deleteBook(+id);
    return { message: success ? 'Книга удалена' : 'Книга не найдена' };
  }
}
