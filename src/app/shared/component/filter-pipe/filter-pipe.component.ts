import { Component, OnInit } from '@angular/core';
import { IPlayer } from '../../models/player';
import { PlayerArr } from '../../const/playes';

@Component({
  selector: 'app-filter-pipe',
  templateUrl: './filter-pipe.component.html',
  styleUrls: ['./filter-pipe.component.scss']
})
export class FilterPipeComponent implements OnInit {
  newPlayesArr : Array<IPlayer>=PlayerArr
  searchedValue: string = ''
  selectedOption :string = 'Search By Team'
  optionArr: Array<string> = ['Search By Name', 'Search By Team', 'Search By Role']
 
  constructor() { }

  ngOnInit(): void {
  }

}
