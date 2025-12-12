import { Component } from '@angular/core';
import { ConfigFormComponent } from './components/config-form/config-form.component';
import { JuegoComponent } from './components/juego/juego.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    standalone: true,
    imports: [CommonModule, ConfigFormComponent, JuegoComponent]
})
export class AppComponent {}