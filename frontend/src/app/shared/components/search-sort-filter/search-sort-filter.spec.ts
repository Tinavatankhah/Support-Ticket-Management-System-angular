import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchSortFilter } from './search-sort-filter';

describe('SearchSortFilter', () => {
  let component: SearchSortFilter;
  let fixture: ComponentFixture<SearchSortFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchSortFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchSortFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
