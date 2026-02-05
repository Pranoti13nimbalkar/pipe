import { Pipe, PipeTransform } from '@angular/core';
import { IPlayer } from '../models/player';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform( Arr: IPlayer[], searchedPlayer: string): IPlayer[] {
    if(!searchedPlayer){
      return Arr
    }
    if(!Arr){
      return []
    }
    let filterArr=  Arr.filter(pArr=> (pArr.name.concat(pArr.role).concat( pArr.team)).toLowerCase().includes(searchedPlayer.toLowerCase()))
     return filterArr
  }

}
