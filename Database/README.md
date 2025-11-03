# 🗄️ Base de Dados — Projeto Pizzaria

Este diretório contém os ficheiros necessários para criar a estrutura da base de dados utilizada no projeto **Pizzaria**.

---

## 📦 Ficheiros incluídos

| Ficheiro | Descrição |
|-----------|------------|
| **schema.sql** | Contém as instruções `CREATE DATABASE`, `CREATE TABLE`, `FOREIGN KEY`, etc. (estrutura da base de dados). |
| **README.md** | Este ficheiro — instruções de configuração. |

---

## ⚙️ Pré-requisitos

Antes de importar a base de dados, certifique-se que tem o **MySQL** instalado e a funcionar.

- **MySQL Workbench** (ou qualquer cliente MySQL)
- **Conta com privilégios de criação de base de dados**

---

## 🧩 Passos para criar a base de dados

1. **Abrir o MySQL Workbench**  
   Ligue-se ao seu servidor local (por exemplo: `localhost`, utilizador `root`).

2. **Executar o script `schema.sql`**  
   - Clique em *File → Open SQL Script* e abra o ficheiro `schema.sql`.  
   - Execute o script com o ícone do raio (*Execute*).  
   Isto vai criar a base de dados e as tabelas necessárias.