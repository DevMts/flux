import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getHealth', () => {
  it('should return the API health information', () => {
    const result = appController.getHealth();

    expect(result).toMatchObject({
      status: 'ok',
      application: 'Flux API',
      version: '1.0.0',
    });
  });
});
});
