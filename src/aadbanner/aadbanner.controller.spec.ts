import { Test, TestingModule } from '@nestjs/testing';
import { AadbannerController } from './aadbanner.controller';
import { AadbannerService } from './aadbanner.service';

describe('AadbannerController', () => {
  let controller: AadbannerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AadbannerController],
      providers: [AadbannerService],
    }).compile();

    controller = module.get<AadbannerController>(AadbannerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
