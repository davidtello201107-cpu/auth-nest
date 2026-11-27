
import { Categoria } from './entities/categoria.entity';
import { DataSource } from 'typeorm';

export const categoriaProviders = [
  {
    provide: 'CATEGORIA_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Categoria),
    inject: [DataSource],
  },
];
