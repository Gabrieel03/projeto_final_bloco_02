import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { Categoria } from "../entities/categoria.entity";
import { CategoriaService } from "../service/categoria.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags('Categoria')
@Controller('/categoria')
export class CategoriaController {
    constructor(private readonly CategoriaService: CategoriaService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista todas as categorias' })
    findAll(): Promise<Categoria[]> {
        return this.CategoriaService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista uma categoria pelo id' })
    findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
        return this.CategoriaService.findById(id);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista uma categoria pelo nome' })
    findByNome(@Param('nome') nome: string): Promise<Categoria[]> {
        return this.CategoriaService.findByNome(nome);
    }

    @Get('/descricao/:descricao')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista uma categoria pela descrição' })
    fyndByDescricao(@Param('descricao') descricao: string): Promise<Categoria[]> {
        return this.CategoriaService.findByDescricao(descricao);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Cria uma categoria' })
    create(@Body() categoria: Categoria): Promise<Categoria> {
        return this.CategoriaService.create(categoria);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Atualiza uma categoria' })
    update(@Body() categoria: Categoria): Promise<Categoria> {
        return this.CategoriaService.update(categoria);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Deleta uma categoria' })
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.CategoriaService.delete(id);
    }
}