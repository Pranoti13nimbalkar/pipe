import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DefaultPipeComponent } from './shared/component/default-pipe/default-pipe.component';
import { SummaryComponent } from './shared/component/summary/summary.component';
import { FilterPipeComponent } from './shared/component/filter-pipe/filter-pipe.component';

const routes: Routes = [
    {
      path: 'defaultPipe',
      component: DefaultPipeComponent
    },
     {
      path: 'summaryPipe',
      component: SummaryComponent
    },
     {
      path: 'filterPipe',
      component: FilterPipeComponent
    }
    
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
