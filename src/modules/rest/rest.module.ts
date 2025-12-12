import { Module } from '@nestjs/common';
import { ExampleRestController } from './example-rest.controller';

@Module({
  controllers: [ExampleRestController],
})
export class RestModule {}
