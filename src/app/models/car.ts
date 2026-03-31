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
  status: CarStatus; 
  releaseDate: Date;
  imageUrl: string;
  description?: string;
  specifications?: {
    engine: string;
    fuelType: string;
    transmission?: string;
  };
  tags: string[];
  isDiscount?: boolean;
}