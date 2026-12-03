
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

import { ConfigService } from '../config/config.service';
import { ConfigKey } from '../config/config.key';

import { Categoria } from '../modules/categoria/entities/categoria.entity';
import { Persona } from '../modules/persona/entities/persona.entity';
import { User } from '../modules/users/entities/user.entity';
import { Producto } from '../modules/producto/entities/producto.entity';
import { Role } from '../modules/role/entities/role.entity';
import { Cliente } from '../modules/cliente/entities/cliente.entity';
import { Pedido } from '../modules/pedido/entities/pedido.entity';
import { PedidoProducto } from '../modules/pedido/entities/pedido-producto.entity';

export const databaseProviders = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get(ConfigKey.DATABASE_HOST) || 'localhost',
  port: Number(configService.get(ConfigKey.DATABASE_PORT)),
  username: configService.get(ConfigKey.DATABASE_USERNAME) || 'root',
  password: configService.get(ConfigKey.DATABASE_PASSWORD),
  database: configService.get(ConfigKey.DATABASE_NAME),

  entities: [
    Categoria,
    Persona,
    User,
    Producto,
    Role,
    Cliente,
    Pedido,
    PedidoProducto,
  ],

  synchronize: false,
});
