import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TopBooks } from '../top-books/top-books';
import { Categories } from '../categories/categories';
import { Indexes } from '../indexes/indexes';

@Component({
  selector: 'app-layout',
  imports: [InputTextModule, TopBooks, Categories, Indexes],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  standalone: true
})
export class Layout {

}
