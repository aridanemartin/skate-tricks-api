import { Module } from '@nestjs/common';
import { SkatersController } from './skaters.controller';
import { SkatersService } from './skaters.service';

@Module({
  controllers: [SkatersController],
  providers: [SkatersService],
  exports: [SkatersService],
})
export class SkatersModule {}
