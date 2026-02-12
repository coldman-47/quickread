import { Component } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Category } from '../services/category';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  imports: [TagModule, CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
  standalone: true,
})
export class Categories {
  categories: any[] = [];
  constructor(private srv: Category) {
    srv.getCategories().subscribe({
      next: (val: any) => {
        this.categories = val;
      },
    });
  }
}
