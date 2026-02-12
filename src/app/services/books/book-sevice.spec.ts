import { TestBed } from '@angular/core/testing';

import { BookSevice } from './book-sevice';

describe('BookSevice', () => {
  let service: BookSevice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookSevice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
