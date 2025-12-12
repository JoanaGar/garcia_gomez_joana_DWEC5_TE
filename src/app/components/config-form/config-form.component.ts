import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms'; 
import { JuegoService } from '../../services/juego.service'; 
import { Configuracion } from '../../models/configuracion.model'; 

@Component({ 
    selector: 'app-config-form', 
    templateUrl: './config-form.component.html', 
    styleUrls: ['./config-form.component.css'], 
    standalone: true, 
    imports: [CommonModule, ReactiveFormsModule] 
}) 

export class ConfigFormComponent { 
    form: FormGroup; 
    submittedConfig?: Configuracion; 
    juegoEmpezado: boolean = false; 
    
    constructor(private fb: FormBuilder, private juegoService: JuegoService) { 
        this.form = this.fb.group({ 
            nombre: ['', [Validators.required]], 
            apellido: ['', [Validators.required]], 
            rangoMax: [10, [Validators.required, Validators.min(4)]], 
            intentos: [3, [Validators.required, Validators.min(1)]] 
        }); 
    } 
    
    get f() { 
        return this.form.controls; 
    } 
    
    recogerDatos() { 
        if (this.form.invalid) return; 
        const config: Configuracion = { 
            nombre: this.f['nombre'].value, 
            apellido: this.f['apellido'].value, 
            rangoMax: this.f['rangoMax'].value, 
            intentos: this.f['intentos'].value 
        }; 
        
        this.juegoService.configurar(config); 
        this.submittedConfig = { ...config }; 
        this.juegoEmpezado = true; 
        this.form.disable(); 
    } 
    
    reiniciarFormulario() { 
        this.form.reset({ 
            nombre: '', 
            apellido: '', 
            rangoMax: 10, 
            intentos: 3 
        }); 
        this.juegoEmpezado = false; 
        this.submittedConfig = undefined; 
        this.juegoService.resetJuego(); 
        this.form.enable(); 
    } 
}