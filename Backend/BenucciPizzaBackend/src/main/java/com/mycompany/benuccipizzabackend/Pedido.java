package com.mycompany.benuccipizzabackend;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity // Marca a classe como entidade JPA
@Table(name = "pedido") // Define a tabela no banco de dados
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Chave primária auto-increment
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cliente_id") // FK para cliente
    private Cliente cliente;

    private String observacoes; // Observações do pedido

    private BigDecimal valorTotal; // Valor total do pedido

    private LocalDateTime dataPedido = LocalDateTime.now(); // Data do pedido

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Cliente getCliente() { return cliente; }
    public void setCliente(Cliente cliente) { this.cliente = cliente; }

    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }

    public BigDecimal getValorTotal() { return valorTotal; }
    public void setValorTotal(BigDecimal valorTotal) { this.valorTotal = valorTotal; }

    public LocalDateTime getDataPedido() { return dataPedido; }
    public void setDataPedido(LocalDateTime dataPedido) { this.dataPedido = dataPedido; }
}