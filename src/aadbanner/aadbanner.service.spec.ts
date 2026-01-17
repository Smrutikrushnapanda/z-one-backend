import { Test, TestingModule } from '@nestjs/testing';
import { AadbannerService } from './aadbanner.service';

describe('AadbannerService', () => {
  let service: AadbannerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AadbannerService],
    }).compile();

    service = module.get<AadbannerService>(AadbannerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
