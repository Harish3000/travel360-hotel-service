import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @Column()
  destination: string;
  @Column('float')
  rating: number;
  @Column()
  pricePerNight: number;
  @Column({ default: false })
  supportsLateCheckIn: boolean;
}
