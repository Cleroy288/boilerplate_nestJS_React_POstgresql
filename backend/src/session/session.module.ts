import { Module, Global } from '@nestjs/common';
import { SessionService } from './session.service';

@Global() // Make SessionService available to all modules without explicit import
@Module({
  providers: [SessionService],
  exports: [SessionService],
})
export class SessionModule {}
