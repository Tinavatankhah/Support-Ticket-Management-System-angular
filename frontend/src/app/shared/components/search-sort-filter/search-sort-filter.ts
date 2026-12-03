import { Component } from '@angular/core';
import { Search } from '../search/search';
import { Filter } from '../filter/filter';
import { Sort } from '../sort/sort';

@Component({
  selector: 'app-search-sort-filter',
  imports: [Search, Filter,Sort],
  templateUrl: './search-sort-filter.html',
  styleUrl: './search-sort-filter.css',
})
export class SearchSortFilter {}
