import { Component } from '@angular/core';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-categories',
  imports: [TagModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
  standalone: true
})
export class Categories {

}
