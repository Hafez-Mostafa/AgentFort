import { Injectable } from '@nestjs/common';

@Injectable()
export class ToolsService {

    getUser = (userId: number) => {
        return {
            userId,
            name: 'Madonna',
            email: 'Madonna@gmail.com',
            department: 'Marketing'
        };
    };

    getTicket = (ticketId: number)=> {
        return {
            ticketId,
            title: 'Unable to access customer dashboard',
            description: 'User cannot log in to the customer dashboard.',
            status: 'Open',
            priority: 'High',
            assignedToUserId: 20,
            createdAt: '2026-12-18',
            category: 'Technical Support'
        };
    };
}