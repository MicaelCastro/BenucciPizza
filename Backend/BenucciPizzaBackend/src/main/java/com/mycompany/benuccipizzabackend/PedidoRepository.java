package com.mycompany.benuccipizzabackend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository // Marca a interface como repositório Spring
public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    // Lista pedidos de um cliente, ordenados por data decrescente
    List<Pedido> findByClienteIdOrderByDataPedidoDesc(Long clienteId);

    // Lista todos os pedidos, ordenados por data decrescente
    List<Pedido> findAllByOrderByDataPedidoDesc();
}