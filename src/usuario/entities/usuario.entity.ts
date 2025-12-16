import { IsEmail, IsNotEmpty } from "class-validator"
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Produto } from "../../produto/entities/produto.entity"
import { ApiProperty } from "@nestjs/swagger"

@Entity({name: "tb_usuario"})
export class Usuario{
    
    @PrimaryGeneratedColumn()
    @ApiProperty()
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    nome: string

    @IsEmail()
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    usuario: string

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    senha: string

    @Column({length: 5000})
    @ApiProperty()
    foto: string

    @Column({length: 5000})
    @ApiProperty()
    tipo: string

    @OneToMany(() => Produto, (produto) => produto.usuario)
    @ApiProperty({type: () => Produto})
    produtos: Produto[]
}