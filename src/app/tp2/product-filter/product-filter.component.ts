import { Component, ChangeDetectionStrategy, computed, signal } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { httpResource } from "@angular/common/http";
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
  private readonly productsResource = httpResource<ProductApiResponse>(
    () => `${API.products}?limit=0`
  );

  private readonly products = computed<Product[]>(
    () => this.productsResource.hasValue()
      ? this.productsResource.value().products
      : []
  );

  filter = signal("");
  category = signal(ALL);
  readonly ALL = ALL;

  categories = computed(() => [
    ...new Set(this.products().map((p) => p.category))
  ]);

  filteredProducts = computed(() => {
    const text = this.filter().trim().toLowerCase();
    const category = this.category();
    return this.products().filter(
      (p) =>
        (category === ALL || p.category === category) &&
        p.title.toLowerCase().includes(text)
    );
  });
}
