import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity('tb_categoria')
export class Categoria{
    
    @PrimaryGeneratedColumn()
    @ApiProperty()
    id: number;
    
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    nome: string;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    @ApiProperty()
    descricao: string;

    // Uma categoria -> Muitos produtos
    @OneToMany(() => Produto, (produto) => produto.categoria)
    @ApiProperty({type: () => Produto})
    produto: Produto[];
}