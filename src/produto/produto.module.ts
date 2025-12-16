import { forwardRef, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "./entities/produto.entity";
import { ProdutoController } from "./controller/produto.controller";
import { ProdutoService } from "./service/produto.service";
import { CategoriaModule } from "../categoria/categoria.module";
import { UsuarioModule } from "../usuario/usuario.module";


@Module({
    imports: [TypeOrmModule.forFeature([Produto])
    ,CategoriaModule, 
    forwardRef(() => UsuarioModule)],
    controllers: [ProdutoController],
    providers: [ProdutoService],
    exports: [TypeOrmModule, ProdutoService],

})
export class ProdutoModule { };