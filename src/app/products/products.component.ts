import { Component, inject } from "@angular/core";
import { AsyncPipe, CurrencyPipe } from "@angular/common";
import {
  BehaviorSubject,
  Observable,
  catchError,
  concatMap,
  filter,
  map,
  merge,
  of,
  scan,
  shareReplay,
  startWith,
  takeWhile,
} from "rxjs";
import { ToastrService } from "ngx-toastr";
import { Product } from "./dto/product.dto";
import { ProductService } from "./services/product.service";
import { ProductApiResponse } from "./dto/product-api-response.dto";
import { Settings } from "./dto/product-settings.dto";

const PAGE_SIZE = 12;

const hasMore = ({ skip, products, total }: ProductApiResponse) =>
  skip + products.length < total;

@Component({
  selector: "app-products",
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent {
  private productService = inject(ProductService);
  private toastr = inject(ToastrService);

  /** Chaque émission = une demande de page (limit/skip). */
  private settings$ = new BehaviorSubject<Settings>({
    limit: PAGE_SIZE,
    skip: 0,
  });

  /**
   * Réponses de l'API (null en cas d'erreur). concatMap garantit l'ordre des
   * pages et takeWhile (inclusif) complète le flux dès que tous les produits
   * sont chargés : plus aucun appel n'est fait ensuite.
   */
  private raw$ = this.settings$.pipe(
    concatMap((settings) =>
      this.productService.getProducts(settings).pipe(
        catchError(() => {
          this.toastr.error("Impossible de charger les produits, réessayez.");
          return of(null);
        })
      )
    ),
    takeWhile((res) => !res || hasMore(res), true),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  private response$ = this.raw$.pipe(
    filter((res): res is ProductApiResponse => res !== null)
  );

  /** Flux cumulé des produits à afficher. */
  products$: Observable<Product[]> = this.response$.pipe(
    scan((all, { products }) => [...all, ...products], [] as Product[]),
    startWith([] as Product[])
  );

  total$ = this.response$.pipe(map(({ total }) => total));

  /** true tant qu'une page est en cours de chargement. */
  loading$ = merge(
    this.settings$.pipe(map(() => true)),
    this.raw$.pipe(map(() => false))
  );

  /** false quand le dernier chargement a atteint la fin de la liste. */
  hasMore$ = this.response$.pipe(map(hasMore), startWith(true));

  loadMore(alreadyLoaded: number) {
    this.settings$.next({ limit: PAGE_SIZE, skip: alreadyLoaded });
  }
}
