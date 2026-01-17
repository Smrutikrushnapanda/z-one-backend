import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AadBanner {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  imageUrl: string;

  @Column({ default: false }) // ✅ Only one true at a time
  isActive: boolean;
}
