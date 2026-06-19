# Portal do Aluno - Academia SATC

Sistema web desenvolvido em React para simular um portal acadêmico, permitindo autenticação de usuários, gerenciamento de disciplinas, edição de perfil e utilização de um Tutor IA integrado à API da Groq.

## Tecnologias Utilizadas

- React
- Vite
- React Router DOM
- JavaScript
- CSS
- API da Groq

## Funcionalidades

- Login e cadastro de usuários;
- Recuperação de senha;
- Dashboard do aluno;
- Gerenciamento de disciplinas;
- Edição de perfil;
- Tutor IA para auxílio em dúvidas acadêmicas.

## Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js (versão 20 ou superior);
- npm (instalado juntamente com o Node.js);
- Uma chave gratuita da Groq, disponível em: https://console.groq.com/.

Verifique a instalação do Node.js e do npm:

```bash
node -v
npm -v
```

Na raiz do projeto (mesmo nível do arquivo `package.json`), crie um arquivo chamado `.env` contendo:

```env
VITE_GROQ_API_KEY=sua_chave_aqui
```

Substitua `sua_chave_aqui` pela chave gerada em sua conta Groq.

## Instalação e Execução do Projeto

Abra um terminal na pasta do projeto e instale as dependências:

```bash
npm install
```

Em seguida, inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Após a inicialização, a aplicação estará disponível em:

```text
http://localhost:5173
```