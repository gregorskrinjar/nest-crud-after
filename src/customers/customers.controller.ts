import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CustomersFacade } from './customers.facade';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { FilterCustomersByMonthDto } from './dto/filter-customers-by-month.dto';
import { SearchCustomersDto } from './dto/search-customers.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
    private readonly customersFacade: CustomersFacade,
  ) {}

  @Get()
  findAll() {
    return this.customersService.findAll();
  }

  @Get('search')
  search(@Query() query: SearchCustomersDto) {
    return this.customersService.search(query);
  }

  @Get('sort/by-date')
  sortByDate() {
    return this.customersService.sortByDate();
  }

  @Get('filter/by-month')
  filterByMonth(@Query() query: FilterCustomersByMonthDto) {
    return this.customersService.filterByMonth(query);
  }

  @Get(':id/details')
  findDetails(@Param('id', ParseIntPipe) id: number) {
    return this.customersFacade.findCustomerDetails(id);
  }

  @Get(':id/notes')
  findNotes(@Param('id', ParseIntPipe) id: number) {
    return this.customersFacade.findCustomerNotes(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.customersService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateCustomerDto) {
    return this.customersService.create(body);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCustomerDto,
  ) {
    return this.customersService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.customersService.remove(id);
  }
}
