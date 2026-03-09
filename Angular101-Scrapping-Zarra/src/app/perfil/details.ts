import {ChangeDetectorRef, Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {ServicioJugadores} from '../servicio-jugadores';
import {Jugador} from '../jugador';

@Component({
  selector: 'app-perfil',
  template: `
    <article class="details">
      <img
        class="details-photo"
        [src]="jugador?.photo || defaultPhoto"
        alt="Foto de {{ jugador?.jugador }}"
        (error)="onImageError($event)"
      />
      <section class="details-main">
        <h2 class="details-name">{{ jugador?.jugador }}</h2>
        <p class="details-subtitle">{{ jugador?.equipo }} • {{ jugador?.temporada }}</p>

        <section class="details-stats">
          <h3>Estadísticas</h3>
          <ul>
            <li><strong>Goles:</strong> {{ jugador?.goles }}</li>
            <li><strong>Partidos:</strong> {{ jugador?.partidos }}</li>
            <li><strong>Promedio:</strong> {{ jugador?.promedio }}</li>
          </ul>
        </section>

      </section>
    </article>
  `,
  styleUrls: ['./perfil.css'],
})
export class Perfil {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  route: ActivatedRoute = inject(ActivatedRoute);
  servicioJugadores = inject(ServicioJugadores);
  jugador: Jugador | undefined;
  defaultPhoto = 'https://via.placeholder.com/700x420?text=Jugador';

  constructor() {
    const playerId = parseInt(this.route.snapshot.params['id'], 10);
    this.servicioJugadores.getPlayerById(playerId).then((jugador) => {
      this.jugador = jugador;
      this.changeDetectorRef.markForCheck();
    });
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = this.defaultPhoto;
  }
}
