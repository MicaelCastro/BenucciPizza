package com.mycompany.benuccipizzabackend;

import java.math.BigDecimal;
import java.util.List;

public class PedidoDTO {
    private Long clienteId; // ID do cliente que fez o pedido
    private String observacoes; // Observações do pedido
    private List<ItemPedidoDTO> itens; // Lista de itens do pedido

    // getters e setters
    public Long getClienteId() { return clienteId; }
    public void setClienteId(Long clienteId) { this.clienteId = clienteId; }

    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }

    public List<ItemPedidoDTO> getItens() { return itens; }
    public void setItens(List<ItemPedidoDTO> itens) { this.itens = itens; }
}