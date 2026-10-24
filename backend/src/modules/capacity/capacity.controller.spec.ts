import { Test, TestingModule } from '@nestjs/testing';
import { CapacityController } from './capacity.controller.js';
import { CapacityService } from './capacity.service.js';

describe('CapacityController', () => {
  let controller: CapacityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CapacityController],
      providers: [
        { provide: CapacityService, useValue: {} },
      ],
    }).compile();

    controller = module.get<CapacityController>(CapacityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
