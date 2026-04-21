import { Component } from '@angular/core';

export interface LugarTuristico {
  id: number;
  nombre: string;
  ciudad: string;
  calificacion: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false   // 👈 ESTA LÍNEA ES LA CLAVE
})
export class AppComponent {
  title = 'Lugares Turísticos';

  lugares: LugarTuristico[] = [
    { id: 1, nombre: 'Machu Picchu', ciudad: 'Cusco', calificacion: 5 },
    { id: 2, nombre: 'Lago Titicaca', ciudad: 'Puno', calificacion: 4 },
    { id: 3, nombre: 'Líneas de Nazca', ciudad: 'Ica', calificacion: 4 },
  ];

  nuevoLugar: LugarTuristico = { id: 0, nombre: '', ciudad: '', calificacion: 0 };
  lugarEditando: LugarTuristico | null = null;
  modoEdicion: boolean = false;
  mostrarFormulario: boolean = false;
  mensajeAlerta: string = '';
  mostrarAlerta: boolean = false;
  nextId: number = 4;

  abrirFormularioNuevo(): void {
    this.modoEdicion = false;
    this.nuevoLugar = { id: 0, nombre: '', ciudad: '', calificacion: 0 };
    this.mostrarFormulario = true;
  }

  guardar(): void {
    if (!this.nuevoLugar.nombre || !this.nuevoLugar.ciudad || !this.nuevoLugar.calificacion) {
      this.mostrarMensaje('⚠️ Por favor completa todos los campos.');
      return;
    }
    if (this.nuevoLugar.calificacion < 1 || this.nuevoLugar.calificacion > 5) {
      this.mostrarMensaje('⚠️ La calificación debe estar entre 1 y 5.');
      return;
    }

    if (this.modoEdicion && this.lugarEditando) {
      const index = this.lugares.findIndex(l => l.id === this.lugarEditando!.id);
      if (index !== -1) this.lugares[index] = { ...this.nuevoLugar };
      this.mostrarMensaje('✅ Lugar actualizado correctamente.');
    } else {
      this.nuevoLugar.id = this.nextId++;
      this.lugares.push({ ...this.nuevoLugar });
      this.mostrarMensaje('✅ Lugar agregado correctamente.');
    }
    this.cancelar();
  }

  editar(lugar: LugarTuristico): void {
    this.modoEdicion = true;
    this.lugarEditando = lugar;
    this.nuevoLugar = { ...lugar };
    this.mostrarFormulario = true;
  }

  eliminar(id: number): void {
    this.lugares = this.lugares.filter(l => l.id !== id);
    this.mostrarMensaje('🗑️ Lugar eliminado.');
  }

  cancelar(): void {
    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.lugarEditando = null;
    this.nuevoLugar = { id: 0, nombre: '', ciudad: '', calificacion: 0 };
  }

  mostrarMensaje(msg: string): void {
    this.mensajeAlerta = msg;
    this.mostrarAlerta = true;
    setTimeout(() => this.mostrarAlerta = false, 3000);
  }

  estrellas(n: number): string[] {
    return Array(5).fill('').map((_, i) => i < n ? '★' : '☆');
  }
}