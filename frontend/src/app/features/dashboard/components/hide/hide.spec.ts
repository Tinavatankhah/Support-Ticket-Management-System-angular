import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hide } from './hide';

describe('Hide', () => {
  let component: Hide;
  let fixture: ComponentFixture<Hide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hide],
    }).compileComponents();

    fixture = TestBed.createComponent(Hide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
