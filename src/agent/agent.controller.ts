import { Body, Controller ,Post} from '@nestjs/common';
import { AgentService } from './agent.service.js';
AgentService
@Controller('agent')
export class AgentController {
constructor(private readonly agentService: AgentService){}

    @Post('run')
    async run(@Body('message') message:string){
        const reply = await this.agentService.run(message)
        return {reply}
    }
}
