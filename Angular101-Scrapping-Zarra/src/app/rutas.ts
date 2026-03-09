import {Routes} from '@angular/router';
import {Busqueda} from './busqueda/home';
import {Perfil} from './perfil/details';

const routeConfig: Routes = [
  {
    path: '',
    component: Busqueda,
    title: 'Zarra Top Scorers',
  },
  {
    path: 'details/:id',
    component: Perfil,
    title: 'Jugador Zarra',
  },
];

export default routeConfig;