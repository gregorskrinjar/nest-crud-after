import { Module } from '@nestjs/common';
import { NoteFactory } from './factories/note.factory';
import { NoteMapper } from './mappers/note.mapper';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
import { NotesRepository } from './repositories/notes.repository';

@Module({
  controllers: [NotesController],
  providers: [NotesService, NotesRepository, NoteFactory, NoteMapper],
  exports: [NotesService],
})
export class NotesModule {}
