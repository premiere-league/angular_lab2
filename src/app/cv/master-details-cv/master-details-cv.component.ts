import { Component, inject } from "@angular/core";
import { AsyncPipe } from "@angular/common";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { catchError, of } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { DefaultImagePipe } from "../pipes/default-image.pipe";

/**
 * Vue "master" : la liste des cvs.
 * La vue "detail" est affichée dans le router-outlet via la route fille :id.
 */
@Component({
  selector: "app-master-details-cv",
  standalone: true,
  imports: [AsyncPipe, RouterLink, RouterLinkActive, RouterOutlet, DefaultImagePipe],
  templateUrl: "./master-details-cv.component.html",
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);
  private toastr = inject(ToastrService);

  cvs$ = this.cvService.getCvs().pipe(
    catchError(() => {
      this.toastr.error("Problème avec le serveur, données fictives affichées.");
      return of(this.cvService.getFakeCvs());
    })
  );
}
