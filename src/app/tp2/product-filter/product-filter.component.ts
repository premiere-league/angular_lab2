import { Component, ChangeDetectionStrategy, computed, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { toSignal } from "@angular/core/rxjs-interop";
import { CurrencyPipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { map } from "rxjs";
import { Product } from "../../products/dto/product.dto";
import { ProductApiResponse } from "../../products/dto/product-api-response.dto";
import { API } from "../../../config/api.config";

const ALL = "";

@Component({
  selector: "app-product-filter",
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: "./product-filter.component.html",
})
export class ProductFilterComponent {
  private http = inject(HttpClient);

  /** null tant que les produits sont en cours de chargement. */
  private products = toSignal<Product[] | null>(
    this.http
      .get<ProductApiResponse>(`${API.products}?limit=0`)
      .pipe(map((res) => res.products)),
    { initialValue: null }
  );

  filter = signal("");
  category = signal(ALL);
  readonly ALL = ALL;

  categories = computed(() => [
    ...new Set((this.products() ?? []).map((p) => p.category)),
  ]);

  /**
   * Dépend des deux critères : changer de catégorie conserve le texte
   * saisi et inversement.
   */
  filteredProducts = computed(() => {
    const text = this.filter().trim().toLowerCase();
    const category = this.category();
    return (this.products() ?? []).filter(
      (p) =>
        (category === ALL || p.category === category) &&
        p.title.toLowerCase().includes(text)
    );
  });

  loading = computed(() => this.products() === null);
}
