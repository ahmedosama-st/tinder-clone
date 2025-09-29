import { Module } from '@nestjs/common';
import { MatchServiceController } from './match-service.controller';
import { MatchServiceService } from './match-service.service';

@Module({
  imports: [],
  controllers: [MatchServiceController],
  providers: [MatchServiceService],
})
export class MatchServiceModule {}
