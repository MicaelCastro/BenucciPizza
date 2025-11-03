🍕 BENUCCI'S PIZZA - INSTRUÇÕES DE INSTALAÇÃO
=============================================

🧾 Resumo do Projeto
---------------------

Benucci’s Pizza é uma aplicação web completa para gestão de uma pizzaria, desenvolvida com Spring Boot e Maven (backend) e HTML/CSS/JavaScript (frontend).
Permite que clientes façam pedidos e reservas online, e que administradores e funcionários giram produtos, pedidos e clientes através de dashboards dedicados.
O projeto inclui uma base de dados relacional, autenticação segura e comunicação via REST API entre o frontend e o backend.



🧰 TECNOLOGIAS USADAS
----------------------

- **Backend:** Java 17+, Spring Boot, Maven  
- **Base de Dados:** MySQL 8+ ou MariaDB  
- **Frontend:** HTML5, CSS, JavaScript, i18n (multi-idioma)  
- **Extras:** Demonstrações visuais em PNG/MP4, suporte a gestão de clientes, produtos, pedidos e reservas.



⚙️ REQUISITOS
--------------

Java 17+ (para backend Spring Boot)

Maven (para gerir dependências do backend)

MySQL 8+ (ou MariaDB)

Browser moderno (Chrome, Firefox, Edge)



📁 ESTRUTURA DO PROJETO
------------------------

```
BenucciPizza/
 ├─ Backend/              <-- Contém o backend Spring Boot
 │   └─ BenucciPizzaBackend/
 ├─ Frontend/             <-- Contém o frontend (HTML/CSS/JS)
 │   └─ Todos os ficheiros .html e .js do Frontend/
 ├─ Database/             <-- Contém schema.sql para criar DB e tabelas
 │   └─ schema.sql
 ├─ Demos/                <-- Imagens e vídeos de demonstração
 │   ├─ DemoHomePage.png
 │   ├─ DemoEmenta.png
 │   ├─ DemoLogin-RegistoCliente.png
 │   ├─ DemoPedido.mp4
 │   ├─ DemoLoginAdministrador.png
 │   ├─ DemoGerarRelatorioPedidos.mp4
 │   ├─ DemoRelatorio.png
 │   ├─ DemoGerirClientes.png
 │   └─ DemoGerirProdutos.png
 └─ README.md             <-- Este ficheiro
```


🚀 PASSOS DE INSTALAÇÃO
------------------------

1️⃣ CRIAR A BASE DE DADOS:

Abra o MySQL ou MariaDB.

Execute o ficheiro Database/schema.sql.
Este ficheiro cria a base de dados, todas as tabelas e colunas necessárias.

Opcionalmente, insira dados aleatórios nas tabelas para testar:

Pizzas (produtos)
Clientes
Funcionários/Admins
Pedidos
Gerar relatórios

Isto permite testar todas as funcionalidades da aplicação: listar produtos, fazer login como cliente, funcionário ou administrador, efetuar pedidos, reservas, etc.


2️⃣ CONFIGURAR O BACKEND:

Abra a pasta do backend no IDE (ex.: NetBeans, IntelliJ, VS Code).  

Configure a variável de ambiente DB_PASSWORD com a password da base de dados conforme o sistema operativo:

Windows (cmd):

set DB_PASSWORD=MinhaSenhaAqui


Linux / MacOS:

export DB_PASSWORD=MinhaSenhaAqui


Verifique o ficheiro application.properties no backend e confirme:

spring.datasource.url=jdbc:mysql://localhost:3306/pizzaria_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver


Execute a classe principal BenucciPizzaBackendApplication.java.


3️⃣ EXECUTAR O FRONTEND:

Abra a pasta do Frontend num programa compatível (ex: Visual Studio Code).

Abra o ficheiro index.html.

Navegue pela aplicação:

Fazer login/registo de clientes

Encomendar pizzas

Reservar mesas

Gestão de produtos, clientes e relatórios (para administrador).

O frontend comunica com o backend automaticamente via fetch.



## 🎥 Demonstração da Aplicação
--------------------------------

### 🖥️ Home Page
![Home Page](Demos/DemoHomePage.png)

### 🍕 Ementa
![Ementa](Demos/DemoEmenta.png)

### 👤 Login / Registo de Cliente
![Login / Registo Cliente](Demos/DemoLogin-RegistoCliente.png)

### 🛒 Pedido em Funcionamento
[🎬 **Ver vídeo da demonstração** (MP4)](Demos/DemoPedido.mp4)

### 👤 Login de Administrador
![Login Administrador](Demos/DemoLoginAdministrador.png)

### 📊 Gerar Relatório de Pedidos
[🎬 **Ver vídeo do Relatório de Pedidos** (MP4)](Demos/DemoGerarRelatorioPedidos.mp4)

### 📄 Relatório Gerado
![Relatório](Demos/DemoRelatorio.png)

### 👥 Gestão de Clientes
![Gerir Clientes](Demos/DemoGerirClientes.png)

### 🛠️ Gestão de Produtos
![Gerir Produtos](Demos/DemoGerirProdutos.png)
