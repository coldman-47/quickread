import { Component, OnInit } from '@angular/core';
import { BookSevice } from '../services/books/book-sevice';
import { Book } from '../models/book';
import { CommonModule, JsonPipe } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-indexes',
  imports: [JsonPipe, CardModule, CommonModule],
  templateUrl: './indexes.html',
  styleUrl: './indexes.scss',
  standalone: true
})
export class Indexes implements OnInit {
  books: Book[] = []

  constructor(private srv: BookSevice) {
    
  }
  ngOnInit(): void {
    this.srv.getBooks({size: 10}).subscribe({
      next: (val) => this.books = val
    })
  }

  select(book: Book){
    this.srv.book.next(book)
  }

}
