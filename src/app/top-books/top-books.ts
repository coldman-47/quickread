import { Component, OnInit } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { CardModule } from 'primeng/card';
import { BookSevice } from '../services/books/book-sevice';
import { Book } from '../models/book';
import { DecimalPipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-top-books',
  imports: [CarouselModule, CardModule, JsonPipe, DecimalPipe],
  templateUrl: './top-books.html',
  styleUrl: './top-books.scss',
  standalone: true,
})
export class TopBooks implements OnInit {
  books: Book[] = [];
  private fac: any;
  colors: string[] = [];

  constructor(private srv: BookSevice) {}

  ngOnInit(): void {
    this.srv.getBooks({ size: 10, sort_by: 'download_count', order_by: 'desc' }).subscribe({
      next: (val: Book[]) => {
        this.books = val.map((item, idx) => {
          // item.cover_image = 'http://localhost:8000/books/image-proxy?url='+ item.cover_image;
          item.pos = idx;
          return item;
        });
      },
      error: (e) => {
        alert();
      },
    });
  }

  getAverageColor(img: any) {
    // console.log(img);

    // const canvas = document.createElement('canvas');
    // const ctx = canvas.getContext('2d');
    // canvas.width = img.target.width;
    // canvas.height = img.target.height;
    // ctx?.drawImage(img.target, 0, 0);

    // const data = ctx?.getImageData(0, 0, canvas.width, canvas.height).data;
    // let r = 0,
    //   g = 0,
    //   b = 0;
    // for (let i = 0; i < data!.length; i += 4) {
    //   r += data![i];
    //   g += data![i + 1];
    //   b += data![i + 2];
    // }
    // const pixelCount = data!.length / 4;
    // return { r: r / pixelCount, g: g / pixelCount, b: b / pixelCount };
  }

  select(book: Book){
    this.srv.book.next(book)
  }
}
