
import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { db } from '../prisma/db.js';

@Injectable()
export class MemoryService {
    private readonly defaultHistoryLimit = 30;
    async getHistory(
        conversationId: string,
        limit: number = this.defaultHistoryLimit
    ): Promise<OpenAI.Responses.ResponseInputItem[]> {
        const safeLimit = Math.max(1, limit);
        const messages = await db.orm.public.Message
            .where({ conversationId })
            .orderBy((message) => message.id.desc())
            .limit(safeLimit * 2)
            .all();

        const chronological = messages.reverse().map(
            (message) =>
                message.payload as unknown as OpenAI.Responses.ResponseInputItem,
        );
        return this.trimToSafeContextWindow(chronological, safeLimit);
    }
    private trimToSafeContextWindow(
        items: OpenAI.Responses.ResponseInputItem[],
        limit: number,
    ): OpenAI.Responses.ResponseInputItem[] {
        if (items.length <= limit) {
            return this.alignStartToUserTurn(items);
        }
        const sliced = items.slice(-limit);
        return this.alignStartToUserTurn(sliced);
    }

    private alignStartToUserTurn(
        items: OpenAI.Responses.ResponseInputItem[],
    ): OpenAI.Responses.ResponseInputItem[] {
        const firstUserIndex = items.findIndex(
            (item) => 'role' in item && item.role === 'user',
        );

        return firstUserIndex > 0 ? items.slice(firstUserIndex) : items;
    }
    async saveHistory(
        conversationId: string,
        messages: OpenAI.Responses.ResponseInputItem[],
    ): Promise<void> {

        const conversation = await db.orm.public.Conversation
            .whereUnique({ id: conversationId })
            .first();

        if (!conversation) {
            await db.orm.public.Conversation.create({
                id: conversationId,
            });
        }

        for (const message of messages) {
            await db.orm.public.Message.create({
                conversationId,
                type: 'type' in message && typeof message.type === 'string'
                    ? message.type
                    : 'unknown',
                role: 'role' in message && typeof message.role === 'string'
                    ? message.role
                    : null,
                payload: JSON.parse(JSON.stringify(message)),
            });
        }
    }
}






// import { Injectable } from '@nestjs/common';
// import OpenAI from 'openai';

// @Injectable()
// export class MemoryService {


//     private conversations = new Map<
//         string,
//         OpenAI.Responses.ResponseInputItem[]
//     >();

//     getHistory(conversationId: string) {
//         return [...(this.conversations.get(conversationId) ?? [])];
//     }

//     saveHistory(
//         conversationId: string,
//         messages: OpenAI.Responses.ResponseInputItem[],
//     ) {
//         this.conversations.set(conversationId, [...messages]);
//     }

// }