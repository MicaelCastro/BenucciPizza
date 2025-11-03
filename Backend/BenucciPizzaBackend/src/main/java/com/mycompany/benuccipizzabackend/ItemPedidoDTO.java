package com.mycompany.benuccipizzabackend;

import java.math.BigDecimal;

public class ItemPedidoDTO {
    private Long produtoId; // ID do produto
    private String nome;    // Nome do produto
    private int quantidade; // Quantidade pedida
    private BigDecimal preco; // Preço unitário

    // getters e setters
    public Long getProdutoId() { return produtoId; }
    public void setProdutoId(Long produtoId) { this.produtoId = produtoId; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public int getQuantidade() { return quantidade; }
    public void setQuantidade(int quantidade) { this.quantidade = quantidade; }

    public BigDecimal getPreco() { return preco; }
    public void setPreco(BigDecimal preco) { this.preco = preco; }
}