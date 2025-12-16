import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseFloatPipe, ParseIntPipe, Post, Put } from "@nestjs/common";
import { Produto } from "../entities/produto.entity";
import { ProdutoService } from "../service/produto.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";


@ApiTags('Produto')
@Controller('/produto')
export class ProdutoController{
    constructor(private readonly produtoService: ProdutoService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista todas os produtos' })
    findAll(): Promise<Produto[]> {
        return this.produtoService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista um produto pelo id' })
    findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
        return this.produtoService.findById(id);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista um produto pelo nome' })
    findByNome(@Param('nome') nome: string): Promise<Produto[]> {
        return this.produtoService.findByNome(nome);
    }

    @Get('/preco/:preco')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista um produto pelo preço' })
    findByPreco(@Param('preco', ParseFloatPipe) preco: number): Promise<Produto[]> {
        return this.produtoService.findByPreco(preco);
    }

    @Get('/descricao/:descricao')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Lista um produto pela descrição' })
    findByDescricao(@Param('descricao') descricao: string): Promise<Produto[]> {
        return this.produtoService.findByDescricao(descricao);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Cria um produto' })
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Atualiza um produto' })
    update(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.update(produto);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Deleta um produto' })
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.produtoService.delete(id);
    }

 }