import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonList, IonLabel, IonCheckbox, IonItem } from '@ionic/angular/standalone';

interface Tarea {
  texto: string; 
  completada: boolean;
  eliminando: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonList, IonItem, IonLabel, IonCheckbox, FormsModule],
})
export class HomePage {
  constructor() {
  this.cargarTarea(); // se ejecuta el método para cargar las tareas guardadas en el localStorage cada vez que se abra la aplicación.
  }

  titulo: string = 'Lista de tareas';
  tareas: Tarea[] = []; 

  nuevaTarea: string = '';

  agregarTarea() {

    if(this.nuevaTarea.trim() === '') {
      return; //si el campo de texto está vacío, no se agrega la tarea.
    }

    const tarea: Tarea = { 
      texto: this.nuevaTarea, 
      completada: false,
      eliminando: false,
    }
    this.tareas.push(tarea); //agregamos la tarea al array de tareas
    this.nuevaTarea = '';

    this.guardarTarea(); //se llama a la función para guardar las tareas en el localStorage cada vez que se agrega una nueva tarea.
    
  }
  
  guardarTarea() {
    localStorage.setItem('tareas', JSON.stringify(this.tareas)); //localStorage solo guarda strings. 
  }

  eliminarTarea(index: number) {
    this.tareas[index].eliminando = true; //marcamos la tarea como eliminada
    this.tareas.splice(index, 1); //recibe la posición y la cantidad de elementos que quiere borrar
    this.guardarTarea(); //se llama a la función para guardarla.
  }

  cargarTarea() { //se tiene que ejecutar cada vez que abra la aplicación
    const tareasGuardadas = localStorage.getItem('tareas'); //obtenemos las tareas guardadas en el localStorage, como es un string lo convertimos en un array de tareas:
    if (tareasGuardadas) { //falsy y thruthy 
      this.tareas = JSON.parse(tareasGuardadas); 
    }
  }

  cambiarEstado(index: number){
      this.tareas[index].completada = !this.tareas[index].completada ; //le asignamos su contrario en caso de que esté completada, la marcamos como no completada y viceversa.
      this.guardarTarea(); //se llama la función para guardarla.
  }
}
