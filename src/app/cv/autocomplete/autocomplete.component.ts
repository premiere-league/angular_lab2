import { Component, ChangeDetectionStrategy, inject, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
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
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule],
})
export class AutocompleteComponent {
  private cvService = inject(CvService);

  search = signal("");

  /**
   * Les signaux sont synchrones : pour debounce et annuler les requêtes http
   * on passe par RxJs (toObservable) puis on revient aux signaux (toSignal).
   * null = pas de recherche en cours (chaîne vide => aucun appel http).
   */
  cvs = toSignal<Cv[] | null>(
    toObservable(this.search).pipe(
      map((value) => value.trim()),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap((name) =>
        name
          ? this.cvService.selectByName(name).pipe(catchError(() => of([] as Cv[])))
          : of(null)
      )
    ),
    { initialValue: null }
  );

  select(cv: Cv) {
    this.cvService.selectCv(cv);
    this.search.set("");
  }
}
