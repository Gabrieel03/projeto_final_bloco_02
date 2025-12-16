import { IsEmail, IsNotEmpty } from "class-validator"
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Produto } from "../../produto/entities/produto.entity"

@Entity({name: "tb_usuario"})
export class Usuario{
    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsEmail()
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    usuario: string

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    senha: string

    @Column({length: 5000})
    foto: string

    @Column({length: 5000})
    tipo: string

    @OneToMany(() => Produto, (produto) => produto.usuario)
    produtos: Produto[]
}