import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { IgxExcelModule } from 'igniteui-angular-excel';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    IgxExcelModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
