import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { catchError, of } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { Cv } from "../model/cv";
import { DefaultImagePipe } from "../pipes/default-image.pipe";

/**
 * Vue "master" : la liste des cvs.
 * La vue "detail" est affichée dans le router-outlet via la route fille :id.
 */
@Component({
  selector: "app-master-details-cv",
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, DefaultImagePipe],
  templateUrl: "./master-details-cv.component.html",
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);
  private toastr = inject(ToastrService);

  /** null tant que la liste est en cours de chargement. */
  cvs = toSignal<Cv[] | null>(
    this.cvService.getCvs().pipe(
      catchError(() => {
        this.toastr.error("Problème avec le serveur, données fictives affichées.");
        return of(this.cvService.getFakeCvs());
      })
    ),
    { initialValue: null }
  );
}
