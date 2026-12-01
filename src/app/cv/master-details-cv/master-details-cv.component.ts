import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { CvService } from "../services/cv.service";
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
  readonly cvs = this.cvService.cvs;
  readonly cvsResource = this.cvService.cvsResource;
}
