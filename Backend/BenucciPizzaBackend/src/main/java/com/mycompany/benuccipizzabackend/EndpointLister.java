package com.mycompany.benuccipizzabackend;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.mvc.method.RequestMappingInfo;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

@Component // Marca a classe como componente Spring
public class EndpointLister {

    @Autowired
    private RequestMappingHandlerMapping handlerMapping; // Injeta o mapeamento de endpoints

    @PostConstruct // Executa após a inicialização do bean
    public void logEndpoints() {
        System.out.println("===== LISTA DE ENDPOINTS DISPONÍVEIS =====");
        for (var entry : handlerMapping.getHandlerMethods().entrySet()) {
            RequestMappingInfo mappingInfo = entry.getKey(); // Informações do endpoint
            HandlerMethod handlerMethod = entry.getValue(); // Método que trata o endpoint
            System.out.println(mappingInfo + " --> " + handlerMethod.getMethod().getName());
        }
        System.out.println("==========================================");
    }
}