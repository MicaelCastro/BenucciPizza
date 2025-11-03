package com.mycompany.benuccipizzabackend;

import org.springframework.boot.SpringApplication;       // Classe principal para iniciar uma aplicação Spring Boot
import org.springframework.boot.autoconfigure.SpringBootApplication; // Ativa configuração automática do Spring Boot

@SpringBootApplication    // Anotação que indica que esta é a aplicação Spring Boot principal
public class BenucciPizzaBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BenucciPizzaBackendApplication.class, args);
    }
}