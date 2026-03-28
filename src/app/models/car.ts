// Створюємо перерахування статусів (enum)
export enum CarStatus {
  Available = 'Available',
  Sold = 'Sold',
  Reserved = 'Reserved'
}

export interface Car {
  id: number;
  brand: string;
  model: string;
  price: number;
  status: CarStatus; // Тепер він бачитиме CarStatus
  releaseDate: Date;
  imageUrl: string;
  description?: string;
  specifications?: {
    engine: string;
    fuelType: string;
    transmission: string; // Додали для виправлення помилок у mock-data
  };
  tags: string[];
  isDiscount?: boolean;
}