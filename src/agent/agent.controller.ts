import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { isUUID } from 'class-validator';
import { AgentService } from './agent.service.js';

@Controller('agent')
export class AgentController {
    constructor(private readonly agentService: AgentService) {}

    @Post('run')
    async run(
        @Body()
        body: {
            message: string;
            conversationId?: string;
        },
    ) {
        const rawId = body?.conversationId?.trim();

        if (rawId && !isUUID(rawId)) {
            throw new BadRequestException('Invalid conversationId');
        }

        const conversationId = rawId || randomUUID();

        return this.agentService.run(body.message, conversationId);
    }
}