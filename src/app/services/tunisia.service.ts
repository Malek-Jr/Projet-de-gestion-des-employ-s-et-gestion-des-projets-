import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TunisiaService {

  constructor() { }

  getDateTunisie(): Date {
    const dateUTC = new Date(); // Heure en UTC
    const utcOffsetTunisie = 1; // La Tunisie est à UTC+1

    // Ajuster l'heure pour la Tunisie
    const dateTunisie = new Date(dateUTC.getTime() + (utcOffsetTunisie * 60 * 60 * 1000));

    return dateTunisie;
  }
}
