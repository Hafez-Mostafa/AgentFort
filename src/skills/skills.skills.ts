interface Skill {
    name: string;
    description: string;
    instructions: string;
}

const skills: Skill[] = [
    {
        name: 'ticket_reply',
        description: 'Use this when the user asks to draft a reply to a ticket.',
        instructions: `
            1. Use get_ticket to get the ticket details.
            2. Write a professional reply to the customer.
`,
    },
    {
        name: 'ticket_overview',
        description: 'Use this when the user asks about a ticket.',
        instructions: `
            1. Use get_ticket to get the ticket details.
            2. Use get_user with ticket.assignedTo to look up the assignee.
            3. Only return information that came from the tools.
            4. Suggest a next step for the user.
            `,
    },
];

export default skills;







// export const ticketReply={

// 'name':'ticket_reply',
// 'description':'use this when user asks to draft a reply to a ticket ',
// 'instructions':`
// 1- use get_ticket to get ticket details
// 2- write a professional reply to the customer
// `

// }



// export const ticketOverview={

// 'name':'ticket_overview',
// 'description':'use this when user asks about ticket ',
// 'instructions':`
// 1- use get_ticket to get ticket details
// 2- use get_user with assignedTo from ticket.,
// 3- only return information from Tools
// 4- suggest next step for user.
// `

// }