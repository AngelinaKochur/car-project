import { Car, CarStatus } from './models/car';

export const CARS: Car[] = [
    {
        id: 1,
        brand: 'Tesla',
        model: 'Model S',
        description: 'Флагманський електричний седан з автопілотом.',
        price: 85000,
        imageUrl: 'https://placehold.co/400x250/003366/white?text=Tesla+Model+S',
        releaseDate: new Date('2023-11-15'),
        status: CarStatus.Available,
        tags: ['Electric', 'Luxury', 'Tech'],
        specifications: { engine: 'Dual Motor', fuelType: 'Electric', transmission: 'Auto' },
        isDiscount: true // Етап 2: Додано акцію (з'явиться червоний бейдж)
    },
    {
        id: 2,
        brand: 'BMW',
        model: 'M4 Competition',
        description: 'Потужне купе для справжніх поціновувачів драйву.',
        price: 92000,
        imageUrl: 'https://placehold.co/400x250/990000/white?text=BMW+M4',
        releaseDate: new Date('2024-01-10'),
        status: CarStatus.Reserved, // Етап 1: Статус Reserved (жовтий бейдж)
        tags: ['Sport', 'German', 'Fast'],
        specifications: { engine: '3.0L Turbo', fuelType: 'Petrol', transmission: 'M Steptronic' }
    },
    {
        id: 3,
        brand: 'Audi',
        model: 'RS6 Avant',
        description: 'Потужний універсал, що поєднує практичність і суперкар динаміку.',
        price: 125000, // Етап 5: Ціна > 100к (золота рамка)
        imageUrl: 'https://placehold.co/400x250/222222/white?text=Audi+RS6',
        releaseDate: new Date('2024-02-20'),
        status: CarStatus.Available,
        tags: ['Sport', 'Luxury', 'Wagon'],
        specifications: { engine: '4.0L V8 Twin Turbo', fuelType: 'Petrol', transmission: 'Tiptronic' }
    },
    {
        id: 4,
        brand: 'Porsche',
        model: '911 Carrera',
        description: 'Ікона спортивних авто з бездоганною керованістю.',
        price: 115000, // Етап 5: Ціна > 100к (золота рамка)
        imageUrl: 'https://placehold.co/400x250/cccccc/black?text=Porsche+911',
        releaseDate: new Date('2023-09-05'),
        status: CarStatus.Available,
        tags: ['Sport', 'Premium', 'Iconic'],
        // Етап 3: ВИДАЛЕНО specifications для перевірки Safe Navigation (?.)
    },
    {
        id: 5,
        brand: 'Toyota',
        model: 'Camry Hybrid',
        description: 'Надійний та економічний седан для щоденного використання.',
        price: 32000,
        imageUrl: 'https://placehold.co/400x250/006600/white?text=Toyota+Camry',
        releaseDate: new Date('2024-03-01'),
        status: CarStatus.Sold, // Етап 1 & 2: Статус Sold (червоний бейдж + неактивна кнопка)
        tags: ['Hybrid', 'Reliable', 'Family'],
        specifications: { engine: '2.5L Hybrid', fuelType: 'Hybrid', transmission: 'eCVT' }
    },
    {
        id: 6,
        brand: 'Porsche',
        model: 'Taycan',
        description: 'Електричний спорткар з неймовірною динамікою та технологіями.',
        price: 140000, // Етап 5: Ціна > 100к (золота рамка)
        imageUrl: 'https://placehold.co/400x250/111111/white?text=Porsche+Taycan',
        releaseDate: new Date('2024-04-12'),
        status: CarStatus.Reserved,
        tags: ['Electric', 'Sport', 'Luxury'],
        specifications: { engine: 'Dual Motor', fuelType: 'Electric', transmission: 'Auto' }
    }
];