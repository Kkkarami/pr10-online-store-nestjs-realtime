import { Module } from '@nestjs/common';
import { EventsGateway } from './events/events.gateway';
import { NotificationsController } from './notifications.controller';

@Module({
  providers: [EventsGateway],
  exports: [EventsGateway],
  controllers: [NotificationsController],
})
export class NotificationsModule {}