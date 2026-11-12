import { Component, ChangeDetectionStrategy, computed, linkedSignal, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { countries } from "../data/countries";

@Component({
  selector: "app-currency-selector",
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule],
  templateUrl: "./currency-selector.component.html",
})
export class CurrencySelectorComponent {
  readonly countries = countries;

  /** Pays sélectionné (premier pays par défaut). */
  selectedCountry = signal(countries[0].name);

  /** Monnaies acceptées par le pays sélectionné. */
  currencies = computed(
    () =>
      this.countries.find((c) => c.name === this.selectedCountry())
        ?.acceptedCurrencies ?? []
  );

  /**
   * linkedSignal : se réinitialise quand la liste des monnaies change.
   * On garde l'ancienne valeur si elle existe dans la nouvelle liste,
   * sinon on prend la première monnaie.
   */
  selectedCurrency = linkedSignal<string[], string>({
    source: this.currencies,
    computation: (list, previous) =>
      previous && list.includes(previous.value) ? previous.value : list[0],
  });
}
