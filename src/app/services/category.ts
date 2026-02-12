import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Category {

  private apiUrl = "http://localhost:8000/categories"

  constructor(private http: HttpClient) {
    
  }

  getCategories(){
    return this.http.get(this.apiUrl, {params: {limit: 10}})
  }
  
}
