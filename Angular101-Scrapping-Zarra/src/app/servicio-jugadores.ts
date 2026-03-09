import {Injectable} from '@angular/core';

import {Jugador} from './jugador';

const FALLBACK_JUGADORES: Jugador[] = [
  {
    id: 0,
    temporada: '2008-09',
    jugador: 'David Villa',
    equipo: 'Valencia C. F.',
    goles: '28',
    partidos: '33',
    promedio: '0.85',
  },
  {
    id: 1,
    temporada: '2009-10',
    jugador: 'David Villa (4)',
    equipo: 'Valencia C. F.',
    goles: '21',
    partidos: '32',
    promedio: '0.66',
  },
  {
    id: 2,
    temporada: '2010-11',
    jugador: 'Álvaro Negredo',
    equipo: 'Sevilla F. C.',
    goles: '20',
    partidos: '38',
    promedio: '0.53',
  },
  {
    id: 3,
    temporada: '2011-12',
    jugador: 'Fernando Llorente (1)',
    equipo: 'Athletic Club',
    goles: '17',
    partidos: '32',
    promedio: '0.53',
  },
  {
    id: 4,
    temporada: '2011-12',
    jugador: 'Roberto Soldado (1)',
    equipo: 'Valencia C. F.',
    goles: '17',
    partidos: '32',
    promedio: '0.53',
  },
  {
    id: 5,
    temporada: '2012-13',
    jugador: 'Álvaro Negredo (2)',
    equipo: 'Sevilla F. C.',
    goles: '25',
    partidos: '36',
    promedio: '0.69',
  },
  {
    id: 6,
    temporada: '2013-14',
    jugador: 'Diego Costa (1)',
    equipo: 'Atlético de Madrid',
    goles: '27',
    partidos: '35',
    promedio: '0.77',
  },
  {
    id: 7,
    temporada: '2014-15',
    jugador: 'Aritz Aduriz',
    equipo: 'Athletic Club',
    goles: '18',
    partidos: '31',
    promedio: '0.58',
  },
  {
    id: 8,
    temporada: '2015-16',
    jugador: 'Aritz Aduriz (2)',
    equipo: 'Athletic Club',
    goles: '20',
    partidos: '34',
    promedio: '0.59',
  },
  {
    id: 9,
    temporada: '2016-17',
    jugador: 'Iago Aspas',
    equipo: 'R. C. Celta de Vigo',
    goles: '19',
    partidos: '32',
    promedio: '0.59',
  },
  {
    id: 10,
    temporada: '2017-18',
    jugador: 'Iago Aspas',
    equipo: 'R. C. Celta de Vigo',
    goles: '22',
    partidos: '34',
    promedio: '0.65',
  },
  {
    id: 11,
    temporada: '2018-19',
    jugador: 'Iago Aspas',
    equipo: 'R. C. Celta de Vigo',
    goles: '20',
    partidos: '27',
    promedio: '0.74',
  },
  {
    id: 12,
    temporada: '2019-20',
    jugador: 'Gerard Moreno',
    equipo: 'Villarreal C. F.',
    goles: '18',
    partidos: '35',
    promedio: '0.51',
  },
  {
    id: 13,
    temporada: '2020-21',
    jugador: 'Gerard Moreno (2)',
    equipo: 'Villarreal C. F.',
    goles: '23',
    partidos: '33',
    promedio: '0.70',
  },
  {
    id: 14,
    temporada: '2021-22',
    jugador: 'Iago Aspas (4)',
    equipo: 'R. C. Celta de Vigo',
    goles: '17',
    partidos: '37',
    promedio: '0.46',
  },
  {
    id: 15,
    temporada: '2021-22',
    jugador: 'Raúl de Tomás (1)',
    equipo: 'R .C. D. Espanyol',
    goles: '17',
    partidos: '34',
    promedio: '0.50',
  },
  {
    id: 16,
    temporada: '2022-23',
    jugador: 'Joselu (1)',
    equipo: 'R. C. D. Espanyol',
    goles: '16',
    partidos: '34',
    promedio: '0.47',
  },
  {
    id: 17,
    temporada: '2023-24',
    jugador: 'Borja Mayoral (1)',
    equipo: 'Getafe C. F.',
    goles: '15',
    partidos: '27',
    promedio: '0.56',
  },
  {
    id: 18,
    temporada: '2023-24',
    jugador: 'Álvaro Morata (1)',
    equipo: 'Atlético de Madrid',
    goles: '15',
    partidos: '32',
    promedio: '0.47',
  },
  {
    id: 19,
    temporada: '2024-25',
    jugador: 'Ayoze Pérez',
    equipo: 'Villarreal C. F.',
    goles: '19',
    partidos: '30',
    promedio: '0.63',
  },
];

@Injectable({
  providedIn: 'root',
})
export class ServicioJugadores {
  url = 'http://localhost:3000/players';

  async getAllPlayers(): Promise<Jugador[]> {
    try {
      const data = await fetch(this.url);
      const players = (await data.json()) ?? FALLBACK_JUGADORES;
      return players.map((player: Jugador) => ({
        ...player,
        photo: player.photo ?? this.computeDefaultPhoto(player),
      }));
    } catch {
      return FALLBACK_JUGADORES.map((player) => ({
        ...player,
        photo: player.photo ?? this.computeDefaultPhoto(player),
      }));
    }
  }

  async getPlayerById(id: number): Promise<Jugador | undefined> {
    try {
      const data = await fetch(`${this.url}/${id}`);
      const player = await data.json();
      if (!player) {
        return FALLBACK_JUGADORES.find((p) => p.id === id);
      }
      return {
        ...player,
        photo: player.photo ?? this.computeDefaultPhoto(player),
      };
    } catch {
      return FALLBACK_JUGADORES.find((p) => p.id === id);
    }
  }

  private computeDefaultPhoto(player: Jugador): string {
    const season = player.temporada.trim().replace(/\s+/g, '-');

    // Use id + temporada for the filename to avoid collisions when multiple rows use
    // the same player name (David Villa, Iago Aspas, etc.).
    // Example filename: `0-2008-09.jpg` or `1-2009-10.jpg`
    // Use a relative assets path to avoid base-href routing issues.
    return `assets/players/${player.id}-${season}.jpg`;
  }

  // Kept for backwards compatibility / demo purposes.
  submitApplication(firstName: string, lastName: string, email: string) {
    // tslint:disable-next-line
    console.log(firstName, lastName, email);
  }
}