export interface PriceItem {
  service: string;
  price: string;
}

export interface PriceCategory {
  id: string;
  title: string;
  items: PriceItem[];
}