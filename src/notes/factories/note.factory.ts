import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from '../dto/create-note.dto';
import { Note } from '../entities/note.entity';

@Injectable()
export class NoteFactory {
  create(id: number, data: CreateNoteDto): Note {
    const now = new Date().toISOString();

    return {
      id,
      customerId: data.customerId,
      vehicleId: data.vehicleId,
      content: data.content,
      createdAt: data.createdAt ?? now,
      updatedAt: data.updatedAt ?? data.createdAt ?? now,
    };
  }
}
