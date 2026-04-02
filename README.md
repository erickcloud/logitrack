# 🚀 Projeto - Instruções de Execução

## 🔹 Backend (Java / Spring Boot)
1. Baixe o projeto e abra a pasta logitrack na sua IDE
2. Volte para pasta principal do projeto e execute o comando no terminal:
   ```bash
   docker-compose up -d
   ```
3. Em seguida, inicie a aplicação Spring Boot

---

## 🔹 Frontend
1. Baixe o projeto e abra a pasta frontendlogitrack na sua IDE
2. No terminal, execute:
   ```bash
   npm install
   npm run start dev
   ```
3. Acesse no navegador:
   ```
   http://localhost:3000/
   ```

---

## 🛠️ Tecnologias e Ferramentas

Além do Spring Boot, foram utilizadas algumas bibliotecas/frameworks para auxiliar no desenvolvimento:

- Lombok  
- Spring Data JPA  
- Flyway  

---

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas (controller, service e repository).

As regras de negócio ficam na camada de serviço (service), o que ajuda a manter o código mais simples e organizado.

---

## 🗄️ Alterações no Script SQL Original

Foi realizada uma modificação na parte de **manutenções**, adicionando novos registros com datas no mês atual.

Essa alteração teve como objetivo melhorar a exibição de informações no dashboard, como:

- Próximas 5 manutenções agendadas  
- Soma do custo total estimado para o mês atual  
