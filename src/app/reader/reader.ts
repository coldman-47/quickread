import { Component } from '@angular/core';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

@Component({
  selector: 'app-reader',
  imports: [NgxExtendedPdfViewerModule],
  templateUrl: './reader.html',
  styleUrl: './reader.scss',
  standalone: true
})
export class Reader {

}
