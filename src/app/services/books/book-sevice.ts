import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from '../../models/book';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookSevice {
  private apiUrl = "http://localhost:8000/books"
  book: Subject<Book> = new Subject()
  constructor(private http: HttpClient) {
    
  }

  getBooks(params: any){
    return this.http.get<Book[]>(this.apiUrl, {params})
  }
  
}
