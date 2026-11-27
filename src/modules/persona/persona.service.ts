
import {
  Injectable,
  Inject,
  NotFoundException,
} from '@nestjs/common';

import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { Persona } from './entities/persona.entity';
import { User } from '../users/entities/user.entity';

import { Repository, DataSource } from 'typeorm';

@Injectable()
export class PersonaService {
  constructor(
    @Inject('PERSONA_REPOSITORY')
    private personaRepository: Repository<Persona>,
    private dataSource: DataSource,
  ) {}

  async create(createPersonaDto: CreatePersonaDto) {
    const user = await this.dataSource
      .getRepository(User)
      .findOneBy({ id: createPersonaDto.userId });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const persona = this.personaRepository.create({
      direccion: createPersonaDto.direccion,
      user: user,
    });

    return this.personaRepository.save(persona);
  }

  findAll() {
    return this.personaRepository.find({
      relations: {
        user: true,
      },
    });
  }

  findOne(id: number) {
    return this.personaRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });
  }

  async update(id: number, updatePersonaDto: UpdatePersonaDto) {
    const persona = await this.personaRepository.findOneBy({ id });

    if (!persona) {
      throw new NotFoundException('Persona no encontrada');
    }

    if (updatePersonaDto.direccion) {
      persona.direccion = updatePersonaDto.direccion;
    }

    if (updatePersonaDto.userId) {
      const user = await this.dataSource
        .getRepository(User)
        .findOneBy({ id: updatePersonaDto.userId });

      if (!user) {
        throw new NotFoundException('Usuario no encontrado');
      }

      persona.user = user;
    }

    return this.personaRepository.save(persona);
  }

  remove(id: number) {
    return this.personaRepository.delete(id);
  }
}
