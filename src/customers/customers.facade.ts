import { Injectable } from '@nestjs/common';
import { NotesService } from '../notes/notes.service';
import { NoteResponse } from '../notes/mappers/note.mapper';
import { VehiclesService } from '../vehicles/vehicles.service';
import { VehicleResponse } from '../vehicles/mappers/vehicle.mapper';
import { CustomersService } from './customers.service';
import { CustomerResponse } from './mappers/customer.mapper';

export interface CustomerDetailsResponse {
  customer: CustomerResponse;
  vehicles: VehicleResponse[];
  notes: NoteResponse[];
}

@Injectable()
export class CustomersFacade {
  constructor(
    private readonly customersService: CustomersService,
    private readonly vehiclesService: VehiclesService,
    private readonly notesService: NotesService,
  ) {}

  findCustomerDetails(id: number): CustomerDetailsResponse {
    return {
      customer: this.customersService.findOne(id),
      vehicles: this.vehiclesService.findByCustomerId(id),
      notes: this.notesService.findByCustomerId(id),
    };
  }

  findAllCustomerDetails(): CustomerDetailsResponse[] {
    return this.customersService
      .findAll()
      .map((customer) => this.findCustomerDetails(customer.id));
  }

  findCustomerNotes(id: number): NoteResponse[] {
    this.customersService.findOne(id);

    return this.notesService.findByCustomerId(id);
  }
}
