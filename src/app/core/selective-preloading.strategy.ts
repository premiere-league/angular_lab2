import { Injectable } from "@angular/core";
import { PreloadingStrategy, Route } from "@angular/router";
import { Observable, of } from "rxjs";

/**
 * Précharge uniquement les routes marquées `data: { preload: true }`.
 * PreloadAllModules téléchargerait aussi les pages rarement visitées
 * (démos, tp...) ; NoPreloading ferait attendre l'utilisateur sur les pages
 * de navigation courante.
 */
@Injectable({ providedIn: "root" })
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return route.data?.["preload"] ? load() : of(null);
  }
}
