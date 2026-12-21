
import { Body, Controller, Post } from '@nestjs/common';
import { AgentService } from './agent.service.js';

@Controller('agent')
export class AgentController {

    constructor(
        private readonly agentService: AgentService
    ) {}

    @Post('run')
    async run(
        @Body() body: {
            message: string;
            conversationId: string;
        }
    ) {
        return this.agentService.run(
            body.message,
            body.conversationId
        );
    }
}
