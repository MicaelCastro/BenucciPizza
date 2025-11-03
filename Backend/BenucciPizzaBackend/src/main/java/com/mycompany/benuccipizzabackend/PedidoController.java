package com.mycompany.benuccipizzabackend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // Marca a classe como controlador REST
@RequestMapping("/api/pedido") // URL base dos endpoints
@CrossOrigin(origins = {
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
    "http://localhost:5500"
}, allowCredentials = "true")
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    // ==========================================================
    // Criar um novo pedido usando PedidoDTO
    // ==========================================================
    @PostMapping
    public Pedido criarPedido(@RequestBody PedidoDTO pedidoDTO) {
        return pedidoService.criarPedido(pedidoDTO);
    }

    // ==========================================================
    // Listar todos os pedidos de um cliente
    // ==========================================================
    @GetMapping("/cliente/{clienteId}")
    public List<Pedido> listarPedidosPorCliente(@PathVariable Long clienteId) {
        return pedidoService.listarPedidosPorCliente(clienteId);
    }

    // ==========================================================
    // Listar todos os pedidos do sistema
    // ==========================================================
    @GetMapping
    public List<Pedido> listarTodos() {
        return pedidoService.listarTodos();
    }
}