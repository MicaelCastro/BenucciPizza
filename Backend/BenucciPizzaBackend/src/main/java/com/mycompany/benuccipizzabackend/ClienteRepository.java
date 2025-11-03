package com.mycompany.benuccipizzabackend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository // Marca a interface como um repositório Spring
public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    // Procura um cliente pelo contacto exato
    Optional<Cliente> findByContacto(String contacto);

}