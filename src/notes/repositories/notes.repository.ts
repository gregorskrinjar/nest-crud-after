import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from '../dto/create-note.dto';
import { UpdateNoteDto } from '../dto/update-note.dto';
import { Note } from '../entities/note.entity';
import { NoteFactory } from '../factories/note.factory';

@Injectable()
export class NotesRepository {
  private notes: Note[] = [
    {
      id: 1,
      customerId: 1,
      content: 'Customer reported unusual engine noise.',
      createdAt: '2026-04-20T11:00:00.000Z',
      updatedAt: '2026-04-20T11:00:00.000Z',
    },
    {
      id: 2,
      customerId: 2,
      content: 'Regular maintenance scheduled for next month.',
      createdAt: '2026-04-21T10:00:00.000Z',
      updatedAt: '2026-04-21T10:00:00.000Z',
    },
  ];

  private nextId = 3;

  constructor(private readonly noteFactory: NoteFactory) {}

  findAll(): Note[] {
    return this.notes;
  }

  findOne(id: number): Note {
    const note = this.notes.find((item) => item.id === id);

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return note;
  }

  findByCustomerId(customerId: number): Note[] {
    return this.notes.filter((item) => item.customerId === customerId);
  }

  create(data: CreateNoteDto): Note {
    const note = this.noteFactory.create(this.nextId, data);

    this.nextId += 1;
    this.notes.push(note);

    return note;
  }

  update(id: number, data: UpdateNoteDto): Note {
    const note = this.findOne(id);
    Object.assign(note, {
      ...data,
      updatedAt: data.updatedAt ?? new Date().toISOString(),
    });

    return note;
  }

  remove(id: number): Note {
    const note = this.findOne(id);
    this.notes = this.notes.filter((item) => item.id !== id);

    return note;
  }
}
