package com.mycompany.benuccipizzabackend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service // Marca a classe como serviço Spring
public class FuncionarioService {

    private final FuncionarioRepository funcionarioRepo;
    private final BCryptPasswordEncoder passwordEncoder;

    public FuncionarioService(FuncionarioRepository funcionarioRepo) {
        this.funcionarioRepo = funcionarioRepo;
        this.passwordEncoder = new BCryptPasswordEncoder(); // Inicializa encoder de senhas
    }

    // ---------------------
    // Autenticar administrador (login seguro)
    // ---------------------
    public Funcionario autenticar(String nome, String senha) throws Exception {
        Funcionario admin = funcionarioRepo.findByNome(nome)
                                           .filter(Funcionario::isAdmin) // Apenas admins
                                           .orElse(null);

        if (admin == null || !passwordEncoder.matches(senha, admin.getSenhaHash())) {
            throw new Exception("Nome ou senha inválidos");
        }
        return admin;
    }

    // ---------------------
    // Salvar novo administrador
    // ---------------------
    public Funcionario salvar(Funcionario admin) {
        admin.setSenhaHash(passwordEncoder.encode(admin.getSenhaHash())); // Hash seguro
        admin.setAdmin(true); // Garante que é admin
        return funcionarioRepo.save(admin);
    }

    // ---------------------
    // Listar todos administradores
    // ---------------------
    public List<Funcionario> listarTodos() {
        return funcionarioRepo.findAll().stream()
                .filter(Funcionario::isAdmin) // Filtra apenas admins
                .toList();
    }

    // ---------------------
    // Eliminar administrador
    // ---------------------
    public void eliminar(Long id) {
        funcionarioRepo.deleteById(id);
    }

    // ---------------------
    // Actualizar administrador
    // ---------------------
    public Funcionario atualizar(Long id, String nome, String senha) {
        return funcionarioRepo.findById(id).map(admin -> {
            admin.setNome(nome);
            if (senha != null && !senha.isBlank()) {
                admin.setSenhaHash(passwordEncoder.encode(senha)); // Actualiza hash
            }
            admin.setAdmin(true); // Mantém admin
            return funcionarioRepo.save(admin);
        }).orElse(null);
    }
}