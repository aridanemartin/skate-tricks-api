import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('REST Example')
@Controller('example')
export class ExampleRestController {
  @Get()
  @ApiOperation({ summary: 'Get all examples' })
  @ApiResponse({ status: 200, description: 'Returns all examples' })
  findAll() {
    return {
      message: 'This is a REST endpoint example',
      data: [],
    };
  }
}
