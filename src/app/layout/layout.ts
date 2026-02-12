import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TopBooks } from '../top-books/top-books';
import { Categories } from '../categories/categories';
import { Indexes } from '../indexes/indexes';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';

@Component({
  selector: 'app-layout',
  imports: [InputTextModule, TopBooks, Categories, Indexes, InputGroupModule, InputGroupAddonModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  standalone: true
})
export class Layout {

}
