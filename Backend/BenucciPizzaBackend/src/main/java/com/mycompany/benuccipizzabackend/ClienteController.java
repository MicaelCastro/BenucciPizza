package com.mycompany.benuccipizzabackend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController // Marca a classe como controlador REST do Spring
@RequestMapping("/api")
@CrossOrigin(origins = {
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
    "http://localhost:5500"
}, allowCredentials = "true")
public class ClienteController {

    private final ClienteService clienteService;
    private final BCryptPasswordEncoder passwordEncoder;

    @Autowired
    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
        this.passwordEncoder = new BCryptPasswordEncoder(); // Para hashear senhas
    }

    // ========================
    // DTOs para requisições e respostas
    // ========================
    public record ClienteRequest(
            @NotBlank String nome,
            @NotBlank String contacto,
            @NotBlank String senha
    ) {}

    public record ClienteResponse(Long id, String nome, String contacto) {}

    // ========================
    // REGISTO DE CLIENTE
    // ========================
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody ClienteRequest request) {
        boolean registrado = clienteService.registerCliente(
                request.nome(),
                request.contacto(),
                passwordEncoder.encode(request.senha()) // hash da senha
        );

        if (!registrado) {
            return ResponseEntity.badRequest()
                    .body("Contacto já registado.");
        }

        Optional<Cliente> clienteOpt = clienteService.getClienteByContacto(request.contacto());
        Cliente c = clienteOpt.orElseThrow();
        return ResponseEntity.ok(new ClienteResponse(c.getId(), c.getNome(), c.getContacto()));
    }

    // ========================
    // LOGIN DE CLIENTE
    // ========================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody ClienteRequest request) {
        Optional<Cliente> clienteOpt = clienteService.getClienteByContacto(request.contacto());
        if (clienteOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Contacto ou senha inválidos.");
        }

        Cliente c = clienteOpt.get();
        if (!passwordEncoder.matches(request.senha(), c.getSenha())) {
            return ResponseEntity.badRequest().body("Contacto ou senha inválidos.");
        }

        return ResponseEntity.ok(new ClienteResponse(c.getId(), c.getNome(), c.getContacto()));
    }

    // ========================
    // LISTAR CLIENTE POR ID
    // ========================
    @GetMapping("/cliente/{id}")
    public ResponseEntity<ClienteResponse> getClienteById(@PathVariable Long id) {
        Cliente c = clienteService.buscarPorId(id);
        if (c != null) {
            return ResponseEntity.ok(new ClienteResponse(c.getId(), c.getNome(), c.getContacto()));
        }
        return ResponseEntity.notFound().build();
    }

    // ========================
    // LISTAR TODOS CLIENTES
    // ========================
    @GetMapping("/cliente")
    public ResponseEntity<List<ClienteResponse>> listarTodos() {
        List<Cliente> clientes = clienteService.listarTodos();
        List<ClienteResponse> response = clientes.stream()
                .map(c -> new ClienteResponse(c.getId(), c.getNome(), c.getContacto()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    // ========================
    // PROCURAR CLIENTE POR CONTACTO
    // ========================
    @GetMapping("/cliente/contacto/{contacto}")
    public ResponseEntity<ClienteResponse> getClientePorContacto(@PathVariable String contacto) {
        return clienteService.getClienteByContacto(contacto)
                .map(c -> ResponseEntity.ok(new ClienteResponse(c.getId(), c.getNome(), c.getContacto())))
                .orElse(ResponseEntity.notFound().build());
    }
}