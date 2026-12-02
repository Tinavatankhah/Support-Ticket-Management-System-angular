import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowTicket } from './show-ticket';

describe('ShowTicket', () => {
  let component: ShowTicket;
  let fixture: ComponentFixture<ShowTicket>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowTicket],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowTicket);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
