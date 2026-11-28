import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Public } from '../../auth/decorators/public.decorator';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
@Public()
export class EventsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`Клієнт підключився: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Клієнт відключився: ${client.id}`);
  }

  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: Socket) {
    client.emit('pong', {
      message: 'pong',
      timestamp: new Date().toISOString(),
    });
  }

  @SubscribeMessage('broadcastNotification')
  handleBroadcast(@MessageBody() message: string) {
    this.server.emit('globalAlert', {
      message,
      timestamp: new Date().toISOString(),
    });
  }


  @SubscribeMessage('joinRoom')
  async handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string },
  ) {
    if (!data?.roomId?.startsWith('delivery_')) {
      client.emit('roomError', {
        message: 'Некоректна кімната доставки',
      });
      return;
    }

    await client.join(data.roomId);

    client.emit('joinedRoom', {
      roomId: data.roomId,
      message: `Ви приєдналися до кімнати ${data.roomId}`,
    });
  }

  @SubscribeMessage('leaveRoom')
  async handleLeaveRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { roomId: string },
  ) {
    if (!data?.roomId?.startsWith('delivery_')) {
      client.emit('roomError', {
        message: 'Некоректна кімната доставки',
      });
      return;
    }

    await client.leave(data.roomId);

    client.emit('leftRoom', {
      roomId: data.roomId,
      message: `Ви залишили кімнату ${data.roomId}`,
    });
  }

  emitToRoom(roomId: string, event: string, data: unknown) {
    this.server.to(roomId).emit(event, data);
  }

  @SubscribeMessage('updateCourierLocation')
  handleCourierLocation(
    @MessageBody()
    data: {
      orderId: string;
      latitude: number;
      longitude: number;
    },
  ) {
    const roomId = `delivery_${data.orderId}`;

    this.emitToRoom(roomId, 'courierLocationUpdated', {
      orderId: data.orderId,
      latitude: data.latitude,
      longitude: data.longitude,
      timestamp: new Date().toISOString(),
    });
  }

}