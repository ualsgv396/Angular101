import {Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Jugador} from '../jugador';

@Component({
  selector: 'app-tarjeta-jugador',
  imports: [RouterLink],
  template: `
    <section class="listing">
      <img
        class="listing-photo"
        [src]="jugador().photo || defaultPhoto"
        alt="Foto de {{ jugador().jugador }}"
        (error)="onImageError($event)"
      />
      <div class="listing-summary">
        <h2 class="listing-heading">{{ jugador().jugador }}</h2>
        <p class="listing-location">{{ jugador().equipo }} • {{ jugador().temporada }}</p>
        <a class="listing-button" [routerLink]="['/details', jugador().id]">Más información</a>
      </div>
    </section>
  `,
  styleUrls: ['./tarjeta-jugador.css'],
})
export class TarjetaJugador {
  jugador = input.required<Jugador>();

  defaultPhoto = 'https://via.placeholder.com/450x280?text=Jugador';

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = this.defaultPhoto;
  }
}
