import { Module } from '@nestjs/common';
import { LlmController } from './llm.controller.js';
import { LlmService } from './llm.service.js';
import { ToolsRegistryService } from '../tools/tools-registery.service.js';
import { ToolsModule } from '../tools/tools.module.js';

@Module({
  imports:[ToolsModule],
  controllers: [LlmController],
providers:[LlmService,ToolsRegistryService],
exports:[LlmService]

})
export class LlmModule {}
