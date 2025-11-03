package com.mycompany.benuccipizzabackend;

import com.fasterxml.jackson.annotation.JsonIgnore;  // Ignora campos na serialização JSON
import jakarta.persistence.*;                       // Anotações JPA para Mapeamento objeto-relacional

@Entity                    // Marca esta classe como entidade JPA (tabela no DB)
@Table(name = "cliente")   // Nome da tabela correspondente no banco de dados
public class Cliente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // Chave primária auto-incrementada
    private Long id;

    private String nome;

    @Column(unique = true, nullable = false)   // Coluna única e obrigatória
    private String contacto;

    @JsonIgnore          // Campo ignorado em respostas JSON (não expõe a senha)
    private String senha;

    // Getters e Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getContacto() {
        return contacto;
    }

    public void setContacto(String contacto) {
        this.contacto = contacto;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }
}