package com.mycompany.benuccipizzabackend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // Marca a classe como controlador REST
@RequestMapping("/api") // URL base dos endpoints
@CrossOrigin(origins = {
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class ProdutoController {

    private final ProdutoService produtoService;

    @Autowired
    public ProdutoController(ProdutoService produtoService) {
        this.produtoService = produtoService;
    }

    // Listar todos os produtos
    @GetMapping("/produto")
    public List<Produto> listarTodos() {
        return produtoService.listarTodos();
    }

    // Procurar produto por ID
    @GetMapping("/produto/{id}")
    public Produto buscarPorId(@PathVariable Long id) {
        return produtoService.buscarPorId(id);
    }

    // Criar novo produto
    @PostMapping("/produto")
    public Produto criarProduto(@RequestBody Produto produto) {
        return produtoService.salvarProduto(produto);
    }

    // Editar produto existente
    @PutMapping("/produto/{id}")
    public Produto editarProduto(@PathVariable Long id, @RequestBody Produto produtoAtualizado) {
        return produtoService.editarProduto(id, produtoAtualizado);
    }

    // Eliminar produto por ID
    @DeleteMapping("/produto/{id}")
    public void eliminarProduto(@PathVariable Long id) {
        produtoService.eliminarProduto(id);
    }
}