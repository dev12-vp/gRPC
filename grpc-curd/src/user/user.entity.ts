import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
} from "typeorm";

@Entity({ schema: "micro", name: "users" })
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 50 })
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ unique: true, nullable: true })
    workEmail: string;

    @Column()
    password: string;

    @Column({ default: true })
    isActive: boolean;

}
