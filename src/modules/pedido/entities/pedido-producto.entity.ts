
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import { Pedido } from './pedido.entity';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('pedido_producto')
export class PedidoProducto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cantidad: number;

  @ManyToOne(() => Pedido)
  pedido: Pedido;

  @ManyToOne(() => Producto)
  producto: Producto;
}
