import { Injectable } from '@angular/core'; 
import { Configuracion } from '../models/configuracion.model'; 
@Injectable({ providedIn: 'root' }) 
export class JuegoService { 
  private _config?: Configuracion; 
  private numeroSecreto: number = 0; 
  private intentosRestantes: number = 0;
  
  configurar(config: Configuracion) { 
    this._config = { ...config }; 
    const max = Math.max(4, Math.floor(config.rangoMax)); 
    this.numeroSecreto = Math.floor(Math.random() * max); 
    this.intentosRestantes = Math.max(1, Math.floor(config.intentos)); 
  } 
  
  resetJuego() { 
    if (!this._config) return;

    const max = Math.max(4, Math.floor(this._config.rangoMax)); 
    this.numeroSecreto = Math.floor(Math.random() * max); 
    this.intentosRestantes = Math.max(1, Math.floor(this._config.intentos)); 
  }
  
  get configuracion() { 
    return this._config ? { ...this._config } : undefined; 
  } 
  
  getIntentosRestantes() { 
    return this.intentosRestantes; 
  } 
  
  comprobar(entrada: number): { resultado: string; ganado: boolean; intentosRestantes: number } { 
    if (this.intentosRestantes <= 0) { 
      return { resultado: 'No tienes intentos', ganado: false, intentosRestantes: 0 }; 
    } 

    this.intentosRestantes -= 1; 

    if (entrada === this.numeroSecreto) { 
      return { resultado: 'Has Ganado', ganado: true, intentosRestantes: this.intentosRestantes }; 
    } 

    if (entrada > this.numeroSecreto) { 
      return { resultado: 'Te pasaste', ganado: false, intentosRestantes: this.intentosRestantes }; 
    } 

    const diff = this.numeroSecreto - entrada; 
    
    if (diff === 1) return { resultado: 'Caliente', ganado: false, intentosRestantes: this.intentosRestantes };
    if (diff === 2) return { resultado: 'Templado', ganado: false, intentosRestantes: this.intentosRestantes };
    if (diff >= 3) return { resultado: 'Frío', ganado: false, intentosRestantes: this.intentosRestantes }; 
    return { resultado: 'Intento', ganado: false, intentosRestantes: this.intentosRestantes };
  } 
}