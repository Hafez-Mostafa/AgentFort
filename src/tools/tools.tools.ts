import OpenAI from "openai";

export const getTicketDefinition:OpenAI.Responses.Tool[]=[
    {
            type:'function',
            name:'getTicket',
            description:'Get a ticket by its numeric ID',
            strict:true,
            parameters:{
                type:'object',
                properties:{
                    ticketId:{
                        type:'number',
                        description:'The ticket ID',
                    },
                },
                required:['ticketId'],
                additionalProperties:false,
            },
        }
]

export const getUserDefinition:OpenAI.Responses.Tool[]=[{
type:"function",
name:"getUser",
description:"Get User Details by User ID.",
strict:true,
parameters:{
    type:"object",
    properties:{
            userId:{
                type:"number",
                description:"ID of the requested user.",

            }
        },
        required:["userId"],
        additionalProperties:false
    }
}

]