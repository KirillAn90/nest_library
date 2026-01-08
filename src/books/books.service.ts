import { Injectable } from '@nestjs/common';

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Война и мир', author: 'Лев Толстой', year: 1869 },
    { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866 },
    { id: 3, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1966 },
  ];

  getAllBooks(): Book[] {
    return this.books;
  }

  getBookById(id: number): Book | undefined {
    return this.books.find(book => book.id === id);
  }

  createBook(book: Omit<Book, 'id'>): Book {
    const newBook: Book = { id: this.books.length + 1, ...book };
    this.books.push(newBook);
    return newBook;
  }

  updateBook(id: number, book: Omit<Book, 'id'>): Book | undefined {
    const index = this.books.findIndex(b => b.id === id);
    if (index === -1) return undefined;
    this.books[index] = { id, ...book };
    return this.books[index];
  }

  deleteBook(id: number): boolean {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) return false;
    this.books.splice(index, 1);
    return true;
  }
}
