import { Component, inject } from "@angular/core";
import { AsyncPipe } from "@angular/common";
import { FormBuilder, AbstractControl, ReactiveFormsModule } from "@angular/forms";
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  switchMap,
} from "rxjs";
import { CvService } from "../services/cv.service";
import { Cv } from "../model/cv";

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
})
export class AutocompleteComponent {
  formBuilder = inject(FormBuilder);
  cvService = inject(CvService);
  get search(): AbstractControl {
    return this.form.get("search")!;
  }
  form = this.formBuilder.group({ search: [""] });

  /**
   * - debounceTime : on attend que l'utilisateur arrête de taper
   * - distinctUntilChanged : pas de requête si la chaîne n'a pas changé
   * - switchMap : annule la requête précédente (seul le dernier résultat compte)
   * - chaîne vide : aucun appel http
   */
  cvs$ = this.search.valueChanges.pipe(
    map((value: string | null) => (value ?? "").trim()),
    debounceTime(400),
    distinctUntilChanged(),
    switchMap((name) =>
      name
        ? this.cvService.selectByName(name).pipe(catchError(() => of([] as Cv[])))
        : of(null)
    )
  );

  select(cv: Cv) {
    this.cvService.selectCv(cv);
    this.form.reset({ search: "" });
  }
}
