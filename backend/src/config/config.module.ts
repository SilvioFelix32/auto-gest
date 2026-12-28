import { Global, Module } from '@nestjs/common';
import { AppEnvironment } from './app-environment.js';

@Global()
@Module({
  providers: [
    {
      provide: AppEnvironment,
      useFactory: () => new AppEnvironment(),
    },
  ],
  exports: [AppEnvironment],
})
export class ConfigModule {}