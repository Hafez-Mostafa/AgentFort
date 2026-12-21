import { Injectable } from '@nestjs/common';
import skills from './skills.skills.js';
import { join } from 'path';
import { readFileSync } from 'fs';
@Injectable()
export class SkillRegistryService {
    private readonly skills = skills

    getDefinition() {
        return this.skills.map(({ name, description }) =>
            ({ name, description }))
    }


    getSkill(name: string): (typeof skills)[number] | undefined {
        return this.skills.find(
            skill => skill.name === name
        );
    }


    getInstructions(name: string) {
        const skill = this.getSkill(name)
        if (!skill) {
            throw new Error(`Skill not found: ${name}`);
        }
        const filePath = join(process.cwd(), 'skills',
         skill.name,
         'Skill.md')
        return readFileSync(filePath, 'utf-8')

    }

}