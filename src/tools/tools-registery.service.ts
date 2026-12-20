
import { Injectable } from '@nestjs/common';
import { ToolsService } from './tools.service.js';
import OpenAI from 'openai';
import { getTicketDefinition, getUserDefinition } from './tools.tools.js';

type ToolEntry = {
    definition: OpenAI.Responses.Tool[];
    execute: (args: Record<string, unknown>) => unknown | Promise<unknown>;
};

@Injectable()
export class ToolsRegistryService {

    constructor(private readonly toolService: ToolsService) {}

    private readonly tools: ToolEntry[] = [
        {
            definition: getTicketDefinition,
            execute: (args) => {
                const ticketId = args.ticketId;

                if (
                    typeof ticketId !== 'number' ||
                    !Number.isInteger(ticketId) ||
                    ticketId <= 0
                ) {
                    throw new Error('Invalid Ticket ID');
                }

                return this.toolService.getTicket(ticketId);
            }
        },
        {
            definition: getUserDefinition,
            execute: (args) => {
                const userId = args.userId;

                if (
                    typeof userId !== 'number' ||
                    !Number.isInteger(userId) ||
                    userId <= 0
                ) {
                    throw new Error('Invalid User ID');
                }

                return this.toolService.getUser(userId);
            }
        }
    ];

    getDefinitions(): OpenAI.Responses.Tool[] {
        return this.tools.flatMap(tool => tool.definition);
    }

    async execute(
        name: string,
        rawArgs: string | Record<string, unknown>
    ) {

        // Find tool
        const tool = this.tools.find(item =>
            item.definition.some(
                definition =>
                    definition.type === 'function' &&
                    definition.name === name
            )
        );

        if (!tool) {
            throw new Error(`Tool is not found: ${name}`);
        }

        // Parse arguments
        let args: unknown;

        try {
            args = typeof rawArgs === 'string'
                ? JSON.parse(rawArgs)
                : rawArgs;
        } catch {
            throw new Error('Invalid JSON arguments');
        }

        // Validate arguments structure
        if (
            typeof args !== 'object' ||
            args === null ||
            Array.isArray(args)
        ) {
            throw new Error('Arguments must be an object');
        }

        // Execute
        return await tool.execute(args as Record<string, unknown>);
    }
}
