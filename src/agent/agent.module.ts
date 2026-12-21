import { Module } from '@nestjs/common';
import { AgentController } from './agent.controller.js';
import { AgentService } from './agent.service.js';
import { LlmModule } from '../llm/llm.module.js';
import { LlmService } from '../llm/llm.service.js';
import { ToolsModule } from '../tools/tools.module.js';
import { SkillsModule } from '../skills/skills.module.js';
import { ToolsRegistryService } from '../tools/tools-registery.service.js';
import { SkillRegistryService } from '../skills/skill-register.service.js';
import { MemoryModule } from '../memory/memory.module.js';

@Module({
  imports:[LlmModule,ToolsModule,SkillsModule,MemoryModule],
  providers:[AgentService],

  controllers: [AgentController]
})
export class AgentModule {}
