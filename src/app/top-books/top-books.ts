import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-top-books',
  imports: [CarouselModule, CardModule],
  templateUrl: './top-books.html',
  styleUrl: './top-books.scss',
  standalone: true
})
export class TopBooks {

}
