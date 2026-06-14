import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { NoteMapper, NoteResponse } from './mappers/note.mapper';
import { NotesRepository } from './repositories/notes.repository';

@Injectable()
export class NotesService {
  constructor(
    private readonly notesRepository: NotesRepository,
    private readonly noteMapper: NoteMapper,
  ) {}

  findAll(): NoteResponse[] {
    return this.noteMapper.toResponseList(this.notesRepository.findAll());
  }

  findOne(id: number): NoteResponse {
    return this.noteMapper.toResponse(this.notesRepository.findOne(id));
  }

  findByCustomerId(customerId: number): NoteResponse[] {
    return this.noteMapper.toResponseList(
      this.notesRepository.findByCustomerId(customerId),
    );
  }

  create(data: CreateNoteDto): NoteResponse {
    return this.noteMapper.toResponse(this.notesRepository.create(data));
  }

  update(id: number, data: UpdateNoteDto): NoteResponse {
    return this.noteMapper.toResponse(this.notesRepository.update(id, data));
  }

  remove(id: number): NoteResponse {
    return this.noteMapper.toResponse(this.notesRepository.remove(id));
  }
}
