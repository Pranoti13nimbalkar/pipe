import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DefaultPipeComponent } from './shared/component/default-pipe/default-pipe.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SummaryComponent } from './shared/component/summary/summary.component';
import { FilterPipeComponent } from './shared/component/filter-pipe/filter-pipe.component';
import { SummaryPipe } from './shared/pipe/summary.pipe';
import { WordLimitPipe } from './shared/pipe/word-limit.pipe';
import { FilterPipe } from './shared/pipe/filter.pipe';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    DefaultPipeComponent,
    NavbarComponent,
    SummaryComponent,
    FilterPipeComponent,
    SummaryPipe,
    WordLimitPipe,
    FilterPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
