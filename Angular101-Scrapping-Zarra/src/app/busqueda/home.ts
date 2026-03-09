import {ChangeDetectorRef, Component, inject} from '@angular/core';
import {NgForOf} from '@angular/common';
import {TarjetaJugador} from '../tarjeta-jugador/tarjeta-jugador';
import {Jugador} from '../jugador';
import {ServicioJugadores} from '../servicio-jugadores';
@Component({
  selector: 'app-busqueda',
  imports: [TarjetaJugador, NgForOf],
  template: `
    <section class="search">
      <form>
        <input type="text" placeholder="Buscar por jugador o equipo" #filter />
        <button class="primary" type="button" (click)="filterResults(filter.value)">Buscar</button>
      </form>
    </section>

    <section class="results">
      <app-tarjeta-jugador
        *ngFor="let player of filteredPlayerList; let i = index"
        [jugador]="player"
      ></app-tarjeta-jugador>
    </section>
  `,
  styleUrls: ['./busqueda.css'],
})
export class Busqueda {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  playerList: Jugador[] = [];
  servicioJugadores: ServicioJugadores = inject(ServicioJugadores);
  filteredPlayerList: Jugador[] = [];

  constructor() {
    this.servicioJugadores.getAllPlayers().then((playerList: Jugador[]) => {
      this.playerList = playerList;
      this.filteredPlayerList = playerList;
      this.changeDetectorRef.markForCheck();
    });
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredPlayerList = this.playerList;
      return;
    }

    const normalized = text.toLowerCase();
    this.filteredPlayerList = this.playerList.filter((player) =>
      player?.jugador.toLowerCase().includes(normalized) ||
      player?.equipo.toLowerCase().includes(normalized),
    );
  }
}