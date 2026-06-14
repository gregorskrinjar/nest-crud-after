import { Injectable } from '@nestjs/common';
import { Note } from '../entities/note.entity';

export interface NoteResponse {
  id: number;
  customerId: number;
  vehicleId?: number;
  content: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class NoteMapper {
  toResponse(note: Note): NoteResponse {
    return {
      id: note.id,
      customerId: note.customerId,
      vehicleId: note.vehicleId,
      content: note.content,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    };
  }

  toResponseList(notes: Note[]): NoteResponse[] {
    return notes.map((note) => this.toResponse(note));
  }
}
