🍕 BENUCCI'S PIZZA - BACKEND
=============================

DESCRIÇÃO
---------
Este é o backend da aplicação Benucci's Pizza, desenvolvido em Spring Boot com Java. 
Fornece API REST para gerir clientes, funcionários (administradores), produtos e pedidos.



🗂️ ESTRUTURA DE FICHEIROS
--------------------------

```
Backend/
 └─ BenucciPizzaBackend/
     ├─ src/
     │   └─ main/
     │       ├─ java/com/mycompany/benuccipizzabackend/
     │       │   ├─ BenucciPizzaBackendApplication.java  <-- Classe principal
     │       │   ├─ Cliente.java
     │       │   ├─ Funcionario.java
     │       │   ├─ Produto.java
     │       │   ├─ Pedido.java
     │       │   ├─ DTOs/
     │       │   │   ├─ FuncionarioDTO.java
     │       │   │   ├─ ItemPedidoDTO.java
     │       │   │   └─ PedidoDTO.java
     │       │   ├─ Repository/
     │       │   │   ├─ ClienteRepository.java
     │       │   │   ├─ FuncionarioRepository.java
     │       │   │   ├─ ProdutoRepository.java
     │       │   │   └─ PedidoRepository.java
     │       │   ├─ Service/
     │       │   │   ├─ ClienteService.java
     │       │   │   ├─ FuncionarioService.java
     │       │   │   ├─ ProdutoService.java
     │       │   │   └─ PedidoService.java
     │       │   └─ Controller/
     │       │       ├─ ClienteController.java
     │       │       ├─ FuncionarioController.java
     │       │       ├─ ProdutoController.java
     │       │       └─ PedidoController.java
     │       └─ resources/
     │           └─ application.properties  <-- Configuração da base de dados
     └─ pom.xml  <-- Dependências Maven
```


⚙️ CONFIGURAÇÃO DA BASE DE DADOS
---------------------------------
O ficheiro `application.properties` encontra-se em:

📍 Backend\BenucciPizzaBackend\src\main\resources\application.properties

Exemplo de configuração usando variável de ambiente:

spring.datasource.url=jdbc:mysql://localhost:3306/pizzaria_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}   # usar variável de ambiente
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

server.port=8081

🔐 Variável de ambiente
------------------------

Antes de executar, defina a variável de ambiente DB_PASSWORD:

- Windows (cmd):
  set DB_PASSWORD=MinhaSenhaAqui
- Linux / MacOS:
  export DB_PASSWORD=MinhaSenhaAqui



▶️ COMO EXECUTAR
-----------------
1. Abra a pasta do projeto "BenucciPizzaBackend" no IDE compatível.
2. Certifique-se de que a base de dados `pizzaria_db` está criada e acessível.
3. Configure a variável de ambiente `DB_PASSWORD`.
4. Execute a classe principal: `BenucciPizzaBackendApplication.java`.



🌐 ENDPOINTS PRINCIPAIS
------------------------
- **Clientes:**
    - `POST /api/register`  → Registar novo cliente
    - `POST /api/login`     → Login cliente
    - `GET /api/cliente`    → Listar todos clientes
    - `GET /api/cliente/{id}` → Buscar cliente por ID
    - `GET /api/cliente/contacto/{contacto}` → Buscar por contacto

- **Funcionários/Admins:**
    - `POST /api/funcionario/login` → Login admin
    - `GET /api/funcionario`        → Listar admins
    - `POST /api/funcionario`       → Criar admin
    - `PUT /api/funcionario/{id}`   → Atualizar admin
    - `DELETE /api/funcionario/{id}` → Eliminar admin

- **Produtos:**
    - `GET /api/produto`            → Listar todos produtos
    - `GET /api/produto/{id}`       → Buscar produto por ID
    - `POST /api/produto`           → Criar produto
    - `PUT /api/produto/{id}`       → Editar produto
    - `DELETE /api/produto/{id}`    → Eliminar produto

- **Pedidos:**
    - `POST /api/pedido`           → Criar pedido
    - `GET /api/pedido`            → Listar todos pedidos
    - `GET /api/pedido/cliente/{id}` → Listar pedidos de um cliente



💬 Observações
---------------
- As senhas de clientes e administradores são armazenadas de forma segura usando hash BCrypt.
- O backend está preparado para CORS, permitindo ligação a frontends em `localhost:3000` e `localhost:5500`.
