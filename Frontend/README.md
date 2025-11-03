🍕 BENUCCI'S PIZZA - FRONTEND
===============================

🧾 DESCRIÇÃO
-------------

Este é o frontend da aplicação Benucci's Pizza, desenvolvido em HTML, CSS e JavaScript puro.
Permite que os clientes e funcionários/admins interajam com a aplicação: visualizar e encomendar pizzas, reservar mesas, consultar pedidos anteriores, gerir produtos e pedidos.
O frontend comunica com o backend via REST API.



🗂️ ESTRUTURA DE FICHEIROS
--------------------------
```
Frontend/
 └─ BenucciPizzaFrontend/
     ├─ index.html                <-- Página inicial
     ├─ login.html                <-- Login / Registo cliente
     ├─ login.js                  <-- Lógica de login/registo cliente
     ├─ pedido.html               <-- Fazer pedido (cliente)
     ├─ pedido.js                 <-- Lógica de pedidos (cliente)
     ├─ resumoPedido.html         <-- Resumo do pedido
     ├─ resumoPedido.js           <-- Lógica do resumo e pagamento
     ├─ reservar.html             <-- Reservar mesa
     ├─ reservar.js               <-- Lógica de reservas
     ├─ sobreNos.html             <-- Sobre nós
     ├─ ementa.html               <-- Ementa geral
     ├─ ementa.js                 <-- Lógica de carregamento da ementa
     ├─ adminLogin.html           <-- Login administrador
     ├─ adminLogin.js             <-- Lógica de login admin
     ├─ adminDashboard.html       <-- Dashboard admin: gerir produtos/pedidos
     ├─ adminDashboard.js         <-- Lógica do dashboard admin
     ├─ funcionarioLogin.html     <-- Login funcionário
     ├─ funcionarioLogin.js       <-- Lógica de login funcionário
     ├─ funcionarioDashboard.html <-- Dashboard funcionário: pedidos e encomendas
     ├─ funcionarioDashboard.js   <-- Lógica do dashboard funcionário
     ├─ estilo.css                <-- Folha de estilos global
     ├─ i18n.js                   <-- Script de tradução (multilinguagem)
     ├─ translations.json         <-- Arquivo JSON com traduções PT/UK/IT
     └─ images/                   <-- Imagens usadas na aplicação
         ├─ pizzaLogo.png
         ├─ fornoLenha.jpg
         └─ favicon.png
```


⚙️ CONFIGURAÇÃO
----------------

Certifique-se de que o backend da aplicação está a correr em http://localhost:8081.

O frontend usa os endpoints do backend para:

POST /api/register → Registo de clientes

POST /api/login → Login de clientes

POST /api/funcionario/login → Login admin/funcionário

GET /api/produto → Listar pizzas

POST /api/produto → Criar produto (admin)

PUT /api/produto/{id} → Editar produto (admin)

DELETE /api/produto/{id} → Eliminar produto (admin)

POST /api/pedido → Criar pedido

GET /api/pedido/cliente/{id} → Consultar pedidos de um cliente

GET /api/pedido → Listar todos pedidos (admin/funcionário)

Guardar idioma selecionado no localStorage.lang (pt, uk, it).



▶️ COMO EXECUTAR
-----------------

Abrir todo o conteúdo da pasta Frontend num programa compatível (ex: Visual Studio Code)

O frontend comunica automaticamente com o backend via fetch.

Depois de efetuar login, os clientes podem:

Fazer pedidos

Ver o resumo do pedido

Reservar mesas

Administradores/funcionários podem aceder aos dashboards respetivos para:

Gerir produtos

Consultar e atualizar pedidos

Listar clientes



🍽️ FUNCIONALIDADES
-------------------

👤 Cliente:

Login / Registo

Pedidos: Seleção de pizzas, cálculo de total, observações, envio para backend.

Resumo do Pedido: Visualizar itens, total, observações e método de pagamento.

Reservas: Formulário de reserva com validação de data e hora.

Multilinguagem: PT, UK, IT usando translations.json e i18n.js.


🧑‍💼 Administrador:

Login Admin (adminLogin.html)

Dashboard Admin (adminDashboard.html):

Listar, criar, editar e eliminar produtos

Consultar todos os pedidos



👨‍🍳 Funcionário:

Login Funcionário (funcionarioLogin.html)

Dashboard Funcionário (funcionarioDashboard.html):

Consultar pedidos

Atualizar status de pedidos



💬 OBSERVAÇÕES
---------------

LocalStorage:

clienteId e clienteNome → informação do cliente logado.

ultimoPedido → mantém pedido até pagamento.

lang → idioma da interface.

Validações:

Campos obrigatórios, datas futuras, pizzas selecionadas.

Mensagens de erro e sucesso são traduzidas automaticamente.

O frontend depende do backend para persistência de dados (clientes, produtos, pedidos, reservas).
