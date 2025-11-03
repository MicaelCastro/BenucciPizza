package com.mycompany.benuccipizzabackend;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

/**
 * Entidade Funcionario.
  */
@Entity // Marca a classe como entidade JPA
@Table(name = "funcionario") // Define o nome da tabela no BD
public class Funcionario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Chave primária auto-increment
    private Long id;

    @Column(unique = true, nullable = false) // Nome único e obrigatório
    private String nome;

    @JsonIgnore // Ignora ao serializar para JSON
    @Column(name = "senha_hash", nullable = false) // Armazena hash da senha
    private String senhaHash;

    @Column(name = "is_admin", nullable = false) // Indica se é administrador
    private boolean isAdmin;

    public Funcionario() {} // Construtor padrão

    // Construtor completo
    public Funcionario(Long id, String nome, String senhaHash, boolean isAdmin) {
        this.id = id;
        this.nome = nome;
        this.senhaHash = senhaHash;
        this.isAdmin = isAdmin;
    }

    // Construtor sem id (para novo funcionário)
    public Funcionario(String nome, String senhaHash, boolean isAdmin) {
        this.nome = nome;
        this.senhaHash = senhaHash;
        this.isAdmin = isAdmin;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getSenhaHash() { return senhaHash; }
    public void setSenhaHash(String senhaHash) { this.senhaHash = senhaHash; }

    public boolean isAdmin() { return isAdmin; }
    public void setAdmin(boolean isAdmin) { this.isAdmin = isAdmin; }
}