import { Component } from '@angular/core';
import { BookSevice } from '../services/books/book-sevice';
import { Book } from '../models/book';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { DialogModule } from 'primeng/dialog';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
  selector: 'app-summary',
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    AvatarModule,
    DialogModule,
    NgxExtendedPdfViewerModule,
  ],
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
})
export class Summary {
  selected: Book | undefined;
  visible = false;
  videoUrl?: SafeResourceUrl;

  constructor(srv: BookSevice, private sanitizer: DomSanitizer) {
    srv.book.subscribe({
      next: (val: any) => {
        const bookUrl = 'https://www.gutenberg.org/ebooks/'+val.cover_image.split("/")[5]+'.html.images'
        console.log(val);
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(bookUrl);
        this.selected = val;
        
      },
    });
  }
}
