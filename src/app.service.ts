import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { seedHotels } from './seeder';
import { Hotel } from './entity/hotel.entity';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @InjectRepository(Hotel)
    private readonly hotelRepository: Repository<Hotel>,
  ) {}

  async onModuleInit() {
    await seedHotels(this.hotelRepository);
  }

  async getHotels(
    destination: string,
    lateCheckIn: boolean,
  ): Promise<{ hotels: Hotel[] }> {
    const options: FindManyOptions<Hotel> = {
      where: { destination },
      order: {
        pricePerNight: 'ASC',
      },
    };
    if (lateCheckIn) {
      options.where = { ...options.where, supportsLateCheckIn: true };
    }
    const hotels = await this.hotelRepository.find(options);
    return { hotels };
  }
}
