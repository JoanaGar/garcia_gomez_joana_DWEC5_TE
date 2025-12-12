import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ConfigFormComponent } from './components/config-form/config-form.component';
import { JuegoComponent } from './components/juego/juego.component';

@NgModule({
    declarations: [AppComponent, ConfigFormComponent, JuegoComponent],
    imports: [BrowserModule, ReactiveFormsModule, FormsModule],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {}