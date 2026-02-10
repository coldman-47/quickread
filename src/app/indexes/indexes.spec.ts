import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Indexes } from './indexes';

describe('Indexes', () => {
  let component: Indexes;
  let fixture: ComponentFixture<Indexes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Indexes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Indexes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
