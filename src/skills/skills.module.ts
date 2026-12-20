import { Module } from '@nestjs/common';
import { SkillsController } from './skills.controller.js';
import { SkillRegistryService } from './skill-register.service.js';

@Module({
  controllers: [SkillsController],
      providers: [SkillRegistryService],
    exports: [SkillRegistryService],
})
export class SkillsModule {}
