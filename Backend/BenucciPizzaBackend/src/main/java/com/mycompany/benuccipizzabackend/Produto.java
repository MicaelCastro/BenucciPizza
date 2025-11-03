package com.mycompany.benuccipizzabackend;

import jakarta.persistence.*;
import java.math.BigDecimal;

/**
 * Entidade Produto.
 */
@Entity // Marca a classe como entidade JPA
@Table(name = "produto") // Define a tabela no banco de dados
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Chave primária auto-increment
    private Long id;

    private String nome;      // Nome do produto
    private String descricao; // Descrição do produto
    private BigDecimal preco; // Preço do produto

    // Construtor vazio
    public Produto() {}

    // Construtor completo
    public Produto(String nome, String descricao, BigDecimal preco) {
        this.nome = nome;
        this.descricao = descricao;
        this.preco = preco;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public BigDecimal getPreco() { return preco; }
    public void setPreco(BigDecimal preco) { this.preco = preco; }
}