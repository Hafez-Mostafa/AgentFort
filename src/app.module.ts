import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AgentService } from './agent/agent.service.js';
import { AgentModule } from './agent/agent.module.js';
import { LlmService } from './llm/llm.service.js';
import { LlmModule } from './llm/llm.module.js';
import { ToolsService } from './tools/tools.service.js';
import { ToolsModule } from './tools/tools.module.js';
import { SkillsService } from './skills/skills.service.js';
import { SkillsModule } from './skills/skills.module.js';
import { ConfigModule } from '@nestjs/config';
import { ToolsRegistryService } from './tools/tools-registery.service.js';
import { MemoryService } from './memory/memory.service.js';
import { MemoryModule } from './memory/memory.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
    AgentModule, LlmModule, ToolsModule, SkillsModule, MemoryModule],
  controllers: [AppController],
  providers: [AppService, AgentService, LlmService, 
    ToolsRegistryService,
    ToolsService, SkillsService, MemoryService],
})
export class AppModule {}
