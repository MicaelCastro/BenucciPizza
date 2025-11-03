package com.mycompany.benuccipizzabackend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // Marca a classe como controlador REST
@RequestMapping("/api/funcionario") // URL base dos endpoints
@CrossOrigin(origins = {
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
    "http://localhost:5500"
}, allowCredentials = "true")
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    public FuncionarioController(FuncionarioService funcionarioService) {
        this.funcionarioService = funcionarioService;
    }

    // ---------------------
    // LOGIN (apenas admin)
    // ---------------------
    @PostMapping("/login")
    public LoginResponse login(@RequestBody FuncionarioDTO login) {
        try {
            Funcionario admin = funcionarioService.autenticar(login.getNome(), login.getSenha());
            return new LoginResponse(true, "Login bem-sucedido", admin.isAdmin());
        } catch (Exception e) {
            return new LoginResponse(false, e.getMessage(), false);
        }
    }

    // ---------------------
    // LISTAR ADMINISTRADORES
    // ---------------------
    @GetMapping
    public List<Funcionario> listar() {
        return funcionarioService.listarTodos();
    }

    // ---------------------
    // CRIAR ADMINISTRADOR
    // ---------------------
    @PostMapping
    public Funcionario criar(@RequestBody Funcionario funcionario) {
        return funcionarioService.salvar(funcionario);
    }

    // ---------------------
    // EDITAR ADMINISTRADOR
    // ---------------------
    @PutMapping("/{id}")
    public Funcionario atualizar(@PathVariable Long id, @RequestBody AtualizarFuncionarioRequest req) {
        return funcionarioService.atualizar(id, req.getNome(), req.getSenha());
    }

    // ---------------------
    // ELIMINAR ADMINISTRADOR
    // ---------------------
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        funcionarioService.eliminar(id);
    }

    // ---------------------
    // DTOs auxiliares
    // ---------------------
    public static class LoginResponse {
        private boolean success;
        private String message;
        private boolean isAdmin;

        public LoginResponse(boolean success, String message, boolean isAdmin) {
            this.success = success;
            this.message = message;
            this.isAdmin = isAdmin;
        }

        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public boolean isAdmin() { return isAdmin; }
    }

    public static class AtualizarFuncionarioRequest {
        private String nome;
        private String senha;

        public String getNome() { return nome; }
        public void setNome(String nome) { this.nome = nome; }
        public String getSenha() { return senha; }
        public void setSenha(String senha) { this.senha = senha; }
    }
}