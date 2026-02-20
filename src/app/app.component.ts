import {Component} from '@angular/core';
import {IonApp, IonRouterOutlet} from '@ionic/angular/standalone';
import {MenuComponent} from "./components/menu/menu.component";
import {addIcons} from "ionicons";
import {
  arrowBack,
  bookOutline, businessOutline, cashOutline,
  cloudyNightOutline, colorPaletteOutline, flaskOutline, globeOutline, hardwareChipOutline,
  heartOutline,
  home,
  logoPinterest,
  logoYoutube,
  menu,
  newspaper,
  newspaperOutline,
  search,
  shareSocial, trophyOutline
} from "ionicons/icons";
import {register} from "swiper/element/bundle";
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],

})
export class AppComponent {
  constructor() {
    addIcons({menu, home, arrowBack, newspaper, logoPinterest, logoYoutube, shareSocial, search,
      //iconos que se pueden introducir por la app de angular
    newspaperOutline, globeOutline, trophyOutline, hardwareChipOutline, cashOutline, businessOutline, colorPaletteOutline,
    flaskOutline, heartOutline, bookOutline, cloudyNightOutline});
  }
}
