import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TopBooks } from '../top-books/top-books';
import { Categories } from '../categories/categories';
import { Indexes } from '../indexes/indexes';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Summary } from '../summary/summary';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { BookSevice } from '../services/books/book-sevice';
import { Book } from '../models/book';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { FormsModule } from '@angular/forms';
import { Category } from '../services/category';

@Component({
  selector: 'app-layout',
  imports: [
    InputTextModule,
    TopBooks,
    Categories,
    Indexes,
    InputGroupModule,
    InputGroupAddonModule,
    Summary,
    AutoCompleteModule,
    ToggleButtonModule,
    FormsModule
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  standalone: true,
})
export class Layout {
  suggestions: Book[] = []
  title = true;
  categories: any = []

  constructor(private srv: BookSevice) {

  }

  search(e: any){
    console.log(e)
    const options = this.title ? {title: e.query} : {autho: e.query}
    this.srv.getBooks(options).subscribe({
      next: (val: any) => {
        this.suggestions = val
      }
    })
  }

  select(e:any){
    console.log(e);
    this.srv.book.next(e.value)
    
  }
}
