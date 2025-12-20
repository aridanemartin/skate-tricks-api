import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './common/config/configuration';
import { validate } from './common/config/env.validation';
import { SkatersModule } from './modules/skaters';
import { SourcesModule } from './modules/sources';
import { TricksModule } from './modules/tricks';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate,
      envFilePath: '.env',
    }),
    TricksModule,
    SkatersModule,
    SourcesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
