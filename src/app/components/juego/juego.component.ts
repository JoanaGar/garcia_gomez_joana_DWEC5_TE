import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { JuegoService } from '../../services/juego.service'; 

@Component({ 
  selector: 'app-juego', 
  templateUrl: './juego.component.html',
    styleUrls: ['./juego.component.css'], 
    standalone: true, 
    imports: [CommonModule, FormsModule] 
}) 

export class JuegoComponent { 
  entrada: number | null = null; 
  mensaje: string = ''; 
  ganado = false; 
  
  constructor(public juegoService: JuegoService) {} 
  
  enviar() { 
    if (this.entrada === null || isNaN(this.entrada)) return; 
    
    const res = this.juegoService.comprobar(Number(this.entrada)); 
    this.mensaje = res.resultado + (res.ganado ? ' 🎉' : ''); 
    this.ganado = res.ganado; 
  } 
  
  get bienvenida(): string { 
    const cfg = this.juegoService.configuracion; 
    if (!cfg) return ''; 
    return `Ongi Etorri ${cfg.nombre} ${cfg.apellido}`; 
  } 
  
  get intentosRestantes() { 
    return this.juegoService.getIntentosRestantes(); 
  } 
  
  reiniciarJuego() { 
    this.entrada = null; 
    this.mensaje = ''; 
    this.ganado = false; 
    this.juegoService.resetJuego(); 
  } 
}