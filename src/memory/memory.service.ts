import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class MemoryService {


    private conversations = new Map<
        string,
        OpenAI.Responses.ResponseInputItem[]
    >();

    getHistory(conversationId: string) {
        return [...(this.conversations.get(conversationId) ?? [])];
    }

    saveHistory(
        conversationId: string,
        messages: OpenAI.Responses.ResponseInputItem[],
    ) {
        this.conversations.set(conversationId, [...messages]);
    }

}