
import { Persona } from './entities/persona.entity';
import { DataSource } from 'typeorm';

export const personaProviders = [
  {
    provide: 'PERSONA_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Persona),
    inject: [DataSource],
  },
];
