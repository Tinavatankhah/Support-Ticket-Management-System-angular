import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unread } from './unread';

describe('Unread', () => {
  let component: Unread;
  let fixture: ComponentFixture<Unread>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unread],
    }).compileComponents();

    fixture = TestBed.createComponent(Unread);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
