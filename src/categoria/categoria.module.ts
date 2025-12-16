import { Module } from "@nestjs/common";
import { Categoria } from "./entities/categoria.entity";
import { CategoriaController } from "./controller/categoria.controller";
import { CategoriaService } from "./service/categoria.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [TypeOrmModule.forFeature([Categoria])],
    controllers: [CategoriaController],
    providers: [CategoriaService],
    exports: [TypeOrmModule],
})
export class CategoriaModule { }