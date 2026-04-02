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
- Docker
- React

---

## 🏗️ Arquitetura

O projeto foi desenvolvido seguindo o padrão de arquitetura em camadas, dividido 
principalmente em Controller, Service e Repository.

---

## 🗄️ Alterações no Script SQL Original

Foi realizada uma modificação na parte de **manutenções**, adicionando novos registros com datas no mês atual.

Essa alteração teve como objetivo melhorar a exibição de informações no dashboard, como:

- Próximas 5 manutenções agendadas  
- Soma do custo total estimado para o mês atual

  ## Demonstração do Sistema
  
  A seguir, são apresentados alguns prints das principais funcionalidades do sistema, demonstrando suas telas e operações:

Dashboard:

![dashboard](https://github.com/user-attachments/assets/4d32f8e2-2438-47c8-9249-b447d4469312)


Cadastro de Viagens:


![novasViagens](https://github.com/user-attachments/assets/0f836f64-7319-4c40-a3ac-b0de4a9563a9)


Edição de Viagens:


![novasViagens](https://github.com/user-attachments/assets/dc9e8c21-e6c1-49c6-87ed-a5b9f88c042f)


Novos Veículos:


![novosVeiculos](https://github.com/user-attachments/assets/9517aa6a-c5e9-4204-afba-b9fcf3288cb2)


Listagens de Veículos:


![listagensVeiculos](https://github.com/user-attachments/assets/3d157997-3e35-4c40-a562-2a59a14049dc)


Edição de Veículos:


![editarVeiculos](https://github.com/user-attachments/assets/25642eff-b9c6-4f05-af30-fd64ac3208e0)
