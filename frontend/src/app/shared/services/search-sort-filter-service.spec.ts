import { TestBed } from '@angular/core/testing';

import { SearchSortFilterService } from './search-sort-filter-service';

describe('SearchSortFilterService', () => {
  let service: SearchSortFilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchSortFilterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
