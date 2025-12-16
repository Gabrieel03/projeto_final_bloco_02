import { DeleteResult, ILike, Repository } from "typeorm";
import { Usuario } from "../entities/usuario.entity";
import { forwardRef, HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { ProdutoService } from "../../produto/service/produto.service";
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class UsuarioService {
    constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    
    @Inject(forwardRef(() => ProdutoService))
    private produtoService: ProdutoService
    ) 
    
    { }

    async findAll(): Promise<Usuario[]> {
        return await this.usuarioRepository.find({
            relations: {
                produtos:{
                    categoria: true
                },
            }
        });
    }

    async findByNome(nome: string): Promise<Usuario[]> {
        return await this.usuarioRepository.find({
            where: {
                nome: ILike(`%${nome}%`),
            },
            relations: {
                produtos:{
                    categoria: true
                }
            }
        });
    }

    async findById(id: number): Promise<Usuario> {
        const usuario = await this.usuarioRepository.findOne({
            where: {
                id
            },
            relations: {
                produtos:{
                    categoria: true
                }
            }
        });

        if (!usuario)
            throw new HttpException('Usuário não encontrado!', HttpStatus.NOT_FOUND);

        return usuario;
    }

    async create(usuario: Usuario): Promise<Usuario> {
        return await this.usuarioRepository.save(usuario);
    }

    async update(usuario: Usuario): Promise<Usuario> {
        let buscaUsuario = await this.findById(usuario.id);

        if (!buscaUsuario || !usuario.id)
            throw new HttpException('Usuário não encontrado!', HttpStatus.NOT_FOUND);

        await this.usuarioRepository.update(usuario.id, usuario);
        return await this.usuarioRepository.save(usuario);
    }

    async delete(id: number): Promise<DeleteResult> {
        let buscaUsuario = await this.findById(id);
        if (!buscaUsuario)
            throw new HttpException('Usuário não encontrado!', HttpStatus.NOT_FOUND);

        return await this.usuarioRepository.delete(id);
    }
}