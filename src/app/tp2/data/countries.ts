export interface Country {
  name: string;
  defaultCurrency: string;
  acceptedCurrencies: string[];
}

export const countries: Country[] = [
  { name: 'Tunisia', defaultCurrency: 'TND', acceptedCurrencies: ['TND', 'EUR', 'USD'] },
  { name: 'France', defaultCurrency: 'EUR', acceptedCurrencies: ['EUR', 'USD'] },
  { name: 'UK', defaultCurrency: 'GBP', acceptedCurrencies: ['GBP', 'USD'] },
  { name: 'UAE', defaultCurrency: 'AED', acceptedCurrencies: ['AED', 'EUR', 'USD'] },
  { name: 'USA', defaultCurrency: 'USD', acceptedCurrencies: ['USD'] },
];
