import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Reader } from './reader/reader';
import { Layout } from './layout/layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Reader, Layout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('liseuse');
}
