import { Injectable } from '@nestjs/common';
import skills from './skills.skills.js';
@Injectable()
export class SkillRegistryService {
private  readonly  skills = skills

getDefinition(){
    return this.skills.map(({name, description})=>
    ({name, description}))
}

 
    getSkill(name: string): (typeof skills)[number] | undefined {
        return this.skills.find(
            skill => skill.name === name
        );
    }

}