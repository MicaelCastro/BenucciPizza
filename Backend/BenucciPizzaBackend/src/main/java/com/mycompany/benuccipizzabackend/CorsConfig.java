package com.mycompany.benuccipizzabackend;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration // Marca a classe como configuração Spring
public class CorsConfig {

    @Bean // Cria um bean Spring
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")  // Aplica CORS a todas as rotas
                            .allowedOriginPatterns(
                            "http://127.0.0.1:5500",
                            "http://localhost:5500",
                            "http://127.0.0.1:3000",
                            "http://localhost:3000"
                        )
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Métodos permitidos
                        .allowCredentials(true) // Permite cookies/autenticação
                        .allowedHeaders("*"); // Permite todos os headers

            }
        };
    }
}