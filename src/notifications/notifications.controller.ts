import { Controller, Sse } from '@nestjs/common';
import { interval, map, Observable } from 'rxjs';
import { MessageEvent } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';

@Public()
@Controller('notifications')
export class NotificationsController {
  @Sse('events/stream')
  streamNotifications(): Observable<MessageEvent> {
    return interval(5000).pipe(
      map((tick) => ({
        data: {
          message: 'Оновлення статусу доставки',
          status: 'У процесі',
          tick,
          timestamp: new Date().toISOString(),
        },
      })),
    );
  }
}
