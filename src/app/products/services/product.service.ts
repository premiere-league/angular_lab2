import { HttpClient } from "@angular/common/http";
import { Service, inject } from "@angular/core";
import { API } from "../../../config/api.config";
import { Settings } from "../dto/product-settings.dto";
import { ProductApiResponse } from "../dto/product-api-response.dto";

@Service()
export class ProductService {
  private http = inject(HttpClient);

  getProducts(setting: Settings) {
    const { limit, skip } = setting;
    return this.http.get<ProductApiResponse>(
      `${API.products}?limit=${limit}&skip=${skip}`
    );
  }
}
