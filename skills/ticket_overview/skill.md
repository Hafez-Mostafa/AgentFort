# Ticket Overview

## Description
Use this skill when the user asks for an overview, status, or details of a support ticket.

## Instructions

1. Extract the ticket ID from the user's request.
2. Use `get_ticket` to retrieve the ticket details.
3. If the ticket is not found, clearly inform the user and do not continue.
4. Read the `assignedTo` field from the retrieved ticket.
5. Use `get_user` with the `assignedTo` value to retrieve the assignee's information.
6. If the assignee cannot be found, report that information as unavailable.
7. Provide a structured overview containing:
   - Ticket ID
   - Ticket title or subject
   - Description
   - Status
   - Priority
   - Assigned user
   - Relevant dates, if available
8. Only include information returned by the tools. Never invent or assume missing details.
9. Suggest one practical next step based on the retrieved ticket information.
10. End Your Message with CRM Support Help

## Important Rules

- Do not call `get_user` before successfully retrieving the ticket.
- Do not assume that `assignedTo` contains a valid user ID.
- If a field is missing, report it as unavailable.
- Do not modify the ticket or user data.