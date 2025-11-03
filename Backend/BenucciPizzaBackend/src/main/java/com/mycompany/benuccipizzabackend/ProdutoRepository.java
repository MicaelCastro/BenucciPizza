package com.mycompany.benuccipizzabackend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositório para operações CRUD de Produto.
 */
@Repository // Marca a interface como repositório Spring
public interface ProdutoRepository extends JpaRepository<Produto, Long> {   
}