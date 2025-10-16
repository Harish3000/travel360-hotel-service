import { Controller, Get, Logger, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { SearchHotelDto } from './dto/search-hotel.dto';

@Controller('hotels')
export class AppController {
  private readonly logger = new Logger(AppController.name);
  constructor(private readonly appService: AppService) {}

  @Get('search')
  getHotels(@Query() searchHotelDto: SearchHotelDto) {
    const { destination, date, lateCheckIn } = searchHotelDto;
    this.logger.log(
      `Searching hotels in ${destination} for date ${date}, late check-in: ${lateCheckIn}`,
    );
    const needsLateCheckIn = lateCheckIn === 'true';
    return this.appService.getHotels(destination, needsLateCheckIn);
  }
}
