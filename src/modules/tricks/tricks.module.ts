import { Module } from '@nestjs/common';
import { TricksController } from './tricks.controller';
import { TricksService } from './tricks.service';

@Module({
  controllers: [TricksController],
  providers: [TricksService],
  exports: [TricksService],
})
export class TricksModule {}
