import { Component } from "@angular/core";
import { AsyncPipe, DatePipe, UpperCasePipe } from "@angular/common";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { AutocompleteComponent } from "../autocomplete/autocomplete.component";
import { Cv } from "../model/cv";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { Observable, catchError, of, shareReplay, startWith } from "rxjs";
@Component({
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    UpperCasePipe,
    ListComponent,
    CvCardComponent,
    AutocompleteComponent,
    EmbaucheComponent, // chargé en différé via @defer (voir le template)
  ],
  selector: "app-cv",
  templateUrl: "./cv.component.html",
  styleUrls: ["./cv.component.css"],
})
export class CvComponent {
  readonly cvs$: Observable<Cv[]> = this.cvService.getCvs().pipe(
    catchError(() => {
      this.toastr.error(`
        Attention!! Les données sont fictives, problème avec le serveur.
        Veuillez contacter l'admin.`);
      return of(this.cvService.getFakeCvs());
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );
  readonly selectedCv$ = this.cvService.selectCv$.pipe(startWith(null));
  date = new Date();

  constructor(
    private logger: LoggerService,
    private toastr: ToastrService,
    private cvService: CvService
  ) {
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }
}
