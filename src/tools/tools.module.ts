import { Module } from '@nestjs/common';
import { ToolsController } from './tools.controller.js';
import { ToolsRegistryService } from './tools-registery.service.js';
import { ToolsService } from './tools.service.js';

@Module({imports:[],
  controllers: [ToolsController],
  providers:[ToolsRegistryService,ToolsService],
  exports:[ToolsRegistryService,ToolsService]
})
export class ToolsModule {}
