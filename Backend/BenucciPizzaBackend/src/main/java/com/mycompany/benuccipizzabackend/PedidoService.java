package com.mycompany.benuccipizzabackend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service // Marca a classe como serviço Spring
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository; // Injeta o repositório de pedidos

    // Criar um novo pedido a partir de PedidoDTO
    public Pedido criarPedido(PedidoDTO dto) {
        Pedido pedido = new Pedido();

        Cliente cliente = new Cliente();
        cliente.setId(dto.getClienteId());  // Define apenas o ID do cliente
        pedido.setCliente(cliente);         // Usa a referência ao cliente

        pedido.setObservacoes(dto.getObservacoes());

        // Calcula o valor total do pedido
        BigDecimal total = dto.getItens().stream()
                .map(i -> i.getPreco().multiply(BigDecimal.valueOf(i.getQuantidade())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        pedido.setValorTotal(total);

        return pedidoRepository.save(pedido);
    }

    // Listar pedidos de um cliente, ordenados por data decrescente
    public List<Pedido> listarPedidosPorCliente(Long clienteId) {
        return pedidoRepository.findByClienteIdOrderByDataPedidoDesc(clienteId);
    }

    // Listar todos os pedidos do sistema, ordenados por data decrescente
    public List<Pedido> listarTodos() {
        return pedidoRepository.findAllByOrderByDataPedidoDesc();
    }
}