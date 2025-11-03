package com.mycompany.benuccipizzabackend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service // Marca a classe como serviço Spring
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    @Autowired
    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
        this.passwordEncoder = new BCryptPasswordEncoder(); // Inicializa encoder de senhas
    }

    // Listar todos clientes
    public List<Cliente> listarTodos() {
        return clienteRepository.findAll();
    }

    // Buscar cliente por ID
    public Cliente buscarPorId(Long id) {
        return clienteRepository.findById(id).orElse(null);
    }

    // Buscar cliente por contacto exato
    public Optional<Cliente> getClienteByContacto(String contacto) {
        return clienteRepository.findByContacto(contacto);
    }    

    // Inserir cliente simples
    public Cliente inserirCliente(Cliente cliente) {
        return clienteRepository.save(cliente);
    }

    // Registo seguro: nome, telefone, senha
    public boolean registerCliente(String nome, String contacto, String senha) {
        if (clienteRepository.findByContacto(contacto).isPresent()) {
            return false; // contacto já existe
        }
        Cliente c = new Cliente();
        c.setNome(nome);
        c.setContacto(contacto);
        c.setSenha(passwordEncoder.encode(senha)); // hash da senha
        clienteRepository.save(c);
        return true;
    }

    // Login seguro: verifica telefone e senha
    public boolean loginCliente(String contacto, String senha) {
        Optional<Cliente> clienteOpt = clienteRepository.findByContacto(contacto);
        if (clienteOpt.isPresent()) {
            Cliente c = clienteOpt.get();
            return passwordEncoder.matches(senha, c.getSenha()); // Compara senha
        }
        return false;
    }
}