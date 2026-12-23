
import {
    Injectable,
    InternalServerErrorException,
    ServiceUnavailableException,
} from '@nestjs/common';

import OpenAI from 'openai';

import { LlmService } from '../llm/llm.service.js';
import { SkillRegistryService } from '../skills/skill-register.service.js';
import { ToolsRegistryService } from '../tools/tools-registery.service.js';
import { MemoryService } from '../memory/memory.service.js';
import { isUUID } from 'class-validator';
import { BadRequestException } from '@nestjs/common';
@Injectable()
export class AgentService {

    constructor(
        private readonly llmService: LlmService,
        private readonly skillRegistryService: SkillRegistryService,
        private readonly toolsRegistryService: ToolsRegistryService,
        private readonly memoryService: MemoryService
    ) { }

    async run(
        message: string,
        conversationId: string
    ): Promise<object> {
        const historyLimit = 30;
        // 1. Get conversation history
        if (!isUUID(conversationId)) {
            throw new BadRequestException('Invalid conversationId');
        }

        const historyBeforeRun =
            await this.memoryService.getHistory(conversationId, historyLimit);
        console.log('Hier is your History', historyBeforeRun)

        const initialUserItem: OpenAI.Responses.ResponseInputItem = {
            role: 'user', content: message
        }

        const newHistoryItems: OpenAI.Responses.ResponseInputItem[] = [
            initialUserItem
        ]
        // 2. Select Skill
        const skillName = await this.llmService.selectSkill(
            message,
            this.skillRegistryService.getDefinition(),
        );

        const selectedSkill =
            skillName && skillName !== 'none'
                ? this.skillRegistryService.getSkill(skillName)
                : undefined;

        // 3. Instructions
        const instructions = selectedSkill
            ? this.skillRegistryService.getInstructions(selectedSkill.name)
            : 'You are a helpful assistant. Answer clearly and concisely.';

        // 4. Initial Input
        const input: OpenAI.Responses.ResponseInputItem[] = [
            ...historyBeforeRun,
            initialUserItem];

        const maxIterations = 5;
        let iteration = 0;

        // 5. Agent Loop
        while (iteration < maxIterations) {

            iteration++;

            const reply = await this.llmService.generateLlm(
                input,
                instructions
            );

            if (reply.status !== 'completed') {
                throw new InternalServerErrorException( //The HTTP response status code will be 500.

                    `Reply Status: ${reply.status}`
                );
            }
            const modelOutPutItems =
                reply.output as unknown as OpenAI.Responses.ResponseInputItem[] //Create and manage model responses.;

            // Append model output
            input.push(...(modelOutPutItems));
            newHistoryItems.push(...(modelOutPutItems));


            // Detect function calls
            const calls = reply.output.filter(
                (item): item is OpenAI.Responses.ResponseFunctionToolCall =>
                    item.type === 'function_call'
            );

            // 6. Final response
            if (calls.length === 0) {

                // await this.memoryService.saveHistory(
                //     conversationId,
                // [
                //     ...historyBeforeRun,
                //     { role: 'user', content: message },
                //     { role: 'assistant', content: reply.output_text ?? '' },
                // ]
                await this.memoryService.saveHistory(conversationId, newHistoryItems);
                // );

                return {
                    reply: reply.output_text,
                    skill: selectedSkill?.name ?? 'none',
                    iterations: iteration,
                    conversationId
                };
            }
            // console.log(historyBeforeRun)

            // 7. Execute tools
            for (const call of calls) {

                let result: unknown;

                try {
                    const parsed: unknown = JSON.parse(call.arguments);
                    console.log("parsed", parsed)

                    if (
                        parsed === null ||
                        typeof parsed !== 'object' ||
                        Array.isArray(parsed)
                    ) {
                        console.log('Invalid tool arguments')
                        throw new Error('Invalid tool arguments');
                    }

                    result = await this.toolsRegistryService.execute(
                        call.name,
                        parsed as Record<string, unknown>
                    );

                } catch (error) {

                    result = {
                        error: error instanceof Error
                            ? error.message
                            : 'Tool execution failed',
                    };
                }

                // input.push({
                //     type: 'function_call_output',
                //     call_id: call.call_id,
                //     output: JSON.stringify(result ?? null),
                // });
                const toolOutputItem: OpenAI.Responses.ResponseInputItem = {
                    type: 'function_call_output',
                    call_id: call.call_id,
                    output: JSON.stringify(result ?? null),
                };
                input.push(toolOutputItem);
                newHistoryItems.push(toolOutputItem);
            }
        }

        throw new ServiceUnavailableException(
            `Max agent iterations reached: ${iteration}`
        );
    }
}







