export enum CarStatus {
    Available = 'В наявності',
    Sold = 'Продано',
    Reserved = 'Заброньовано'
}

export interface CarSpecs {
    engine: string;
    fuelType: string;
    transmission: string;
}

export interface Car {
    id: number;
    brand: string;
    model: string;
    description: string;
    price: number;
    imageUrl: string;
    releaseDate: Date;
    status: CarStatus;
    tags: string[];
    specifications: CarSpecs;
}