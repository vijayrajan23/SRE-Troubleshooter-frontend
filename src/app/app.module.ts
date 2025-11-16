import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard.component';
import { AlertListComponent } from './components/alert-list.component';
import { RunbookViewerComponent } from './components/runbook-viewer.component';
import { TitleCasePipe } from './pipes/title-case.pipe'; // ← ADD

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    AlertListComponent,
    RunbookViewerComponent,
    TitleCasePipe  // ← DECLARE
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
