import { Logger } from '@nestjs/common';
import { Repository } from 'typeorm';

const logger = new Logger('Seeder');

export async function seedHotels(hotelRepository: Repository<any>) {
  const hotels = [
    {
      name: 'Grand Hyatt',
      destination: 'BKK',
      rating: 4.5,
      pricePerNight: 150,
      supportsLateCheckIn: true,
    },
    {
      name: 'Beachfront Villa',
      destination: 'BKK',
      rating: 5,
      pricePerNight: 300,
      supportsLateCheckIn: false,
    },
    {
      name: 'Himalayan Retreat',
      destination: 'KTM',
      rating: 4.8,
      pricePerNight: 180,
      supportsLateCheckIn: true,
    },
    {
      name: 'Yak & Yeti Hotel',
      destination: 'KTM',
      rating: 4.3,
      pricePerNight: 120,
      supportsLateCheckIn: false,
    },
  ];
  for (const data of hotels)
    await hotelRepository.save(hotelRepository.create(data));
  logger.log('Hotel data seeded.');
}
