import { BadRequestException, Injectable, InternalServerErrorException, ServiceUnavailableException } from '@nestjs/common';
// LlmService
import { LlmService } from '../llm/llm.service.js';
// SkillRegistryService
import { SkillRegistryService } from '../skills/skill-register.service.js';
// ConfigService
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
// ToolsRegistryService
import { ToolsRegistryService } from '../tools/tools-registery.service.js';


@Injectable()
export class AgentService {

    constructor(
        // private readonly config: ConfigService,
        private readonly llmService: LlmService,
        private readonly skillRegstryService: SkillRegistryService,
        private readonly toolsRegistryService: ToolsRegistryService


    ) { }

    async run(message: string): Promise<object> {


        // 2. Select Skill


        const skill_name =
            await this.llmService.selectSkill(
                message, this.skillRegstryService.getDefinition()
            );

        const selectedSkill =
            this.skillRegstryService.getSkill(skill_name);

        if (!selectedSkill)  {
            return {Reply: "No Matchted Skill for your Request"}
        }
            // throw new BadRequestException("No suitable skill found");

        // 3. Get Model
        //4. Instructions
        const instructions = this.skillRegstryService.getInstructions(skill_name)
        // const instructions = Instructions;
        // 5.Initial Input
        const input: OpenAI.Responses.ResponseInputItem[] = [
            { role: 'user', content: message }
        ];
        const maxIterations = 5;
        let iteration = 0;

        // 6. Agent Loop
        while (iteration < maxIterations) {
            iteration++;

            const reply = await this.llmService.generateLlm(input, instructions);
            // 7. Check reply
            if (reply.status !== 'completed') throw new InternalServerErrorException(
                `Reply Status: ${reply.status}`);

            // 8. Extract tool calls
            const calls = reply.output.filter(
                (item): item is OpenAI.Responses.ResponseFunctionToolCall =>
                    item.type === 'function_call'
            );
            // 9. Return final reply
            if (calls.length === 0) {
                return {
                    reply: reply.output_text,
                    skill: selectedSkill.name,
                    iterations: iteration,

                };
            }
            // 10. Preserve model output 
            input.push(...calls)

            // 11. Exceute tools
            for (const call of calls) {
                let result: unknown;
                try {
                    const args: unknown = JSON.parse(call.arguments)
                    if (args === null || typeof args != 'object' || Array.isArray(args))
                        throw new Error('Invalid too argument');
                    result = await this.toolsRegistryService.execute(
                        call.name, args as Record<string, unknown>
                    );
                } catch (error) {
                    result = {
                        error: error instanceof Error ?
                            error.message
                            : 'Tool execution Failed'
                    }

                }

                // 12. Append tool output 
                input.push({
                    type: 'function_call_output',
                    call_id: call.call_id,
                    output: JSON.stringify(result ?? null)
                })
            }



        }




        throw new ServiceUnavailableException(`Max agent iteraions reached ${iteration}`)
    }


}
