package com.mycompany.benuccipizzabackend;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.List;
import java.math.BigDecimal;

@Service // Marca a classe como serviço Spring
public class ProdutoService {

    private final ProdutoRepository produtoRepo;

    public ProdutoService(ProdutoRepository produtoRepo) {
        this.produtoRepo = produtoRepo;
    }

    // Salvar novo produto com validação
    public Produto salvarProduto(Produto produto) {
        validarProduto(produto);
        return produtoRepo.save(produto);
    }

    // Buscar produto por ID
    public Produto buscarPorId(Long id) {
        return produtoRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado"));
    }

    // Editar produto existente
    public Produto editarProduto(Long id, Produto produtoAtualizado) {
        validarProduto(produtoAtualizado);
        Produto produto = buscarPorId(id);
        produto.setNome(produtoAtualizado.getNome());
        produto.setDescricao(produtoAtualizado.getDescricao());
        produto.setPreco(produtoAtualizado.getPreco());
        return produtoRepo.save(produto);
    }

    // Eliminar produto por ID
    public void eliminarProduto(Long id) {
        if (!produtoRepo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado");
        }
        produtoRepo.deleteById(id);
    }

    // Listar todos os produtos
    public List<Produto> listarTodos() {
        return produtoRepo.findAll();
    }

    // Valida campos do produto
    private void validarProduto(Produto produto) {
        if (produto.getNome() == null || produto.getNome().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome do produto é obrigatório");
        }
        if (produto.getPreco() == null || produto.getPreco().compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Preço inválido");
        }
    }
}