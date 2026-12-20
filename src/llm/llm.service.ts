import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { ResponseInputItem } from 'openai/resources/responses/responses.mjs';
import { ToolsRegistryService } from '../tools/tools-registery.service.js';

@Injectable()
export class LlmService {
    private readonly client: OpenAI;
    private readonly model: string;
    constructor(config: ConfigService,

        private readonly ToolsRegistryService:ToolsRegistryService
    ) {
        this.model = config.getOrThrow<string>('GRQ_API_MODEL')
        this.client = new OpenAI({
            apiKey: config.getOrThrow<string>("GROQ_API_KEY"),
            baseURL: config.getOrThrow<string>("GROQ_API_URL")
        });
    }

    //   get openai(): OpenAI {
    //     return this.client
    // }


    async generateLlm(
        input: ResponseInputItem[],
        instructions: string) {
        return await this.client.responses.create({
            model: this.model,
            instructions,
            input,
            tools:this.ToolsRegistryService.getDefinitions(),
            tool_choice: 'auto',
            parallel_tool_calls: false,
            store: false
        });
    }

    async selectSkill(
    message: string,
    skills: { name: string; description: string }[]
): Promise<string> {

    const response = await this.client.responses.create({
        model: this.model,

        instructions: `
            You are a skill selector.
            Choose the best and suitable Skill for the User Request.

            Available Skills:
            ${JSON.stringify(skills)}

            Return only the exact Skill name.
            If no Skill matches, return "none".
        `,

        input: message,

        tool_choice: 'none',
        store: false
    });

    return response.output_text.trim();
}



}
