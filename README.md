# Amazon Food

Plataforma web para digitalização do atendimento em restaurantes. O **Amazon Food** conecta o cardápio acessado pelo cliente via QR Code às ferramentas operacionais da equipe: gestão administrativa, atendimento, ponto de venda (PDV) e acompanhamento de pedidos na cozinha.

O projeto foi desenvolvido com **Next.js, React, TypeScript e Firebase**, com foco em organizar o fluxo entre salão, cliente e produção em uma única aplicação.

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Firebase-11-ffca28?logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

## Visão geral

A aplicação possui três experiências integradas:

- **Cliente:** acessa o cardápio associado à mesa, explora categorias e produtos, personaliza itens, monta o carrinho e envia pedidos.
- **Atendente:** utiliza o PDV, consulta pedidos vinculados à sua operação e acompanha as mesas sob sua responsabilidade.
- **Administrador:** acompanha indicadores e gerencia o cardápio, mesas, atendentes, clientes, promoções e pedidos, além de visualizar a fila de produção.

## Funcionalidades

### Experiência do cliente

- Acesso ao cardápio por uma URL vinculada à mesa e ao respectivo QR Code.
- Navegação por categorias, produtos e banners promocionais.
- Detalhes dos produtos com descrição, ingredientes e preços.
- Personalização do pedido, permitindo excluir ingredientes.
- Carrinho com controle de quantidades e persistência local no navegador.
- Cálculo de subtotal, taxa de serviço e total do pedido.
- Envio do pedido associado à mesa e ao atendente responsável.
- Consulta de pedidos e acompanhamento das mudanças de status.
- Lista de produtos favoritos.

### Painel administrativo

- Dashboard com indicadores de receita, clientes, pedidos e ocupação de mesas.
- Visualização de vendas recentes e gráfico de desempenho.
- Gestão de produtos e categorias do cardápio.
- Cadastro e manutenção de banners promocionais.
- Cadastro, edição e gerenciamento de mesas.
- Geração e download de QR Codes individuais para as mesas.
- Cadastro e gerenciamento de usuários com perfil de atendente.
- Consulta, filtragem, edição e exclusão de pedidos.
- Acesso ao painel de produção (KDS) e ao PDV.

### Operação e atendimento

- PDV para registrar pedidos diretamente pela equipe.
- Consulta dos pedidos atribuídos ao atendente autenticado.
- Visualização das mesas associadas ao atendente.
- Atualização do status de disponibilidade das mesas.
- Acompanhamento do fluxo de pedidos no painel de cozinha.

### Kitchen Display System (KDS)

O KDS organiza os pedidos em um quadro operacional com três etapas:

1. **Espera:** pedidos recebidos e ainda não iniciados.
2. **Preparação:** pedidos em produção.
3. **Pronto:** pedidos finalizados pela cozinha.

As atualizações são recebidas por assinaturas em tempo real do Firestore, permitindo que a equipe acompanhe a movimentação dos pedidos sem depender de atualização manual da página.

## Fluxo principal

~~~mermaid
flowchart TD
    A[Cliente escaneia o QR Code da mesa] --> B[Cardápio digital]
    B --> C[Seleciona e personaliza produtos]
    C --> D[Adiciona ao carrinho]
    D --> E[Envia o pedido]
    E --> F[Pedido registrado no Firestore]
    F --> G[KDS - Em espera]
    G --> H[Em preparação]
    H --> I[Pronto]
    I --> J[Cliente acompanha o status]
    K[Atendente / PDV] --> F
    L[Administrador] --> M[Gestão de cardápio, mesas e equipe]
    M --> B
~~~

## Tecnologias e arquitetura

| Camada | Tecnologias | Responsabilidade |
|---|---|---|
| Aplicação web | Next.js 15 · App Router | Rotas, layouts e renderização server/client |
| Interface | React 19 · TypeScript 5 | Componentização e tipagem |
| Estilização | Tailwind CSS 3 · Radix UI | Layout responsivo e componentes acessíveis |
| Formulários | React Hook Form · Zod | Estado, validação e submissão de formulários |
| Autenticação | Auth.js / NextAuth v5 | Sessões, login e autorização por perfil |
| Persistência | Firebase Cloud Firestore | Dados de produtos, categorias, mesas, usuários e pedidos |
| Administração Firebase | Firebase Admin SDK | Operações administrativas no servidor |
| Atualização em tempo real | Firestore onSnapshot | Sincronização de pedidos e dados operacionais |
| Visualizações | Recharts | Gráficos do dashboard |
| QR Code | qrcode.react · html-to-image | Geração e exportação dos QR Codes |

### Organização do código

~~~text
.
├── actions/          # Server Actions relacionadas a autenticação e pedidos
├── app/
│   ├── [table]/      # Cardápio e jornada do cliente por mesa
│   ├── @pdv/         # Interface compartilhada do ponto de venda
│   ├── admin/        # Rotas do painel administrativo
│   ├── attendant/    # Rotas da operação de atendimento
│   └── api/          # Endpoints da aplicação, incluindo Auth.js
├── components/       # Componentes de interface e funcionalidades
│   └── ui/           # Componentes reutilizáveis
├── hooks/            # Hooks compartilhados
├── lib/firebase/     # Inicialização e acesso ao Firebase / Firestore
├── providers/        # Contextos de cliente, PDV e sessão
└── utils/            # Formatação, serialização e regras auxiliares
~~~

### Modelo de dados

A camada de persistência utiliza coleções do Cloud Firestore. Entre as coleções acessadas pela aplicação estão:

| Coleção | Finalidade |
|---|---|
| products | Produtos, preços, descrições e ingredientes |
| categories | Categorias do cardápio |
| banners | Banners e conteúdos promocionais |
| tables | Mesas, disponibilidade e vínculo com atendentes |
| orders | Pedidos, itens, valores e estados de produção |
| users | Usuários operacionais e seus perfis |
| favorites | Produtos favoritados pelos clientes |
| counters | Contador sequencial de pedidos |

## Autenticação e perfis

A autenticação é implementada com Auth.js (NextAuth v5), utilizando o adaptador do Firebase para persistência de usuários e sessões.

- **Administrador (admin):** acesso ao dashboard e aos módulos de gestão.
- **Atendente (attendant):** acesso às ferramentas de operação, PDV, pedidos e mesas.
- **Cliente:** autenticação utilizada na jornada de pedidos e consulta de pedidos.

As rotas administrativas e de atendimento verificam a sessão e o perfil do usuário antes de renderizar suas respectivas áreas.

## Como executar localmente

### Pré-requisitos

- Node.js compatível com a versão do Next.js utilizada no projeto.
- npm.
- Projeto Firebase com Cloud Firestore habilitado.
- Credenciais de serviço do Firebase Admin.
- Credenciais OAuth do Google, caso o login Google seja utilizado.

### 1. Clonar o repositório

~~~bash
git clone https://github.com/Augusto9237/amazon-food.git
cd amazon-food
~~~

### 2. Instalar as dependências

~~~bash
npm ci
~~~

### 3. Configurar as variáveis de ambiente

Crie um arquivo **.env.local** na raiz do projeto:

~~~env
# Firebase Client SDK
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Auth.js
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# Firebase Admin SDK
GOOGLE_APPLICATION_CREDENTIALS=
~~~

Preencha as variáveis do Firebase com os dados do projeto no Firebase Console. O valor de GOOGLE_APPLICATION_CREDENTIALS deve conter o JSON da conta de serviço do Firebase Admin em formato de string JSON, pois a inicialização do servidor utiliza JSON.parse nessa variável.

Gere um segredo forte para AUTH_SECRET e configure as credenciais OAuth do Google no Google Cloud Console. Não versione o arquivo .env.local, chaves privadas ou o JSON da conta de serviço.

### 4. Preparar o Firestore

Antes de registrar o primeiro pedido, crie o documento utilizado pelo contador sequencial:

- **Caminho:** counters/orderCounter
- **Campo:** orderCounter
- **Tipo:** número
- **Valor inicial sugerido:** 0

Também é necessário provisionar a conta inicial com perfil **admin** na coleção users. Os demais atendentes podem ser cadastrados pelo painel administrativo. Configure as regras de segurança do Firestore de acordo com os fluxos de leitura e escrita da aplicação antes de disponibilizar o ambiente.

### 5. Iniciar o ambiente de desenvolvimento

~~~bash
npm run dev
~~~

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| npm run dev | Inicia o servidor de desenvolvimento |
| npm run lint | Executa o comando de lint configurado no projeto |
| npm run start | Inicia a aplicação em modo de produção após o build |

O package.json atual não declara um script build. Para gerar o build de produção diretamente, utilize:

~~~bash
npx next build
npm run start
~~~

## Infraestrutura e implantação

O repositório inclui configuração para **Firebase App Hosting** em apphosting.yaml. Para publicar a aplicação, configure as variáveis de ambiente e os segredos exigidos no ambiente de hospedagem, habilite os serviços Firebase necessários e valide as URLs de autenticação OAuth para o domínio publicado.

## Observações sobre o escopo atual

- O fluxo de pedidos registra os dados no Firestore e acompanha estados operacionais como onHold, inPreparation, ready, paid e finished.
- A taxa de serviço está definida em 10% no fluxo atual de checkout e PDV.
- O código analisado não apresenta integração com gateway de pagamento online; o foco está no registro e no gerenciamento operacional dos pedidos.
- O estado do carrinho é mantido no navegador por meio de localStorage.

## Contexto do projeto

O Amazon Food foi concebido como uma solução integrada para aproximar a experiência digital do cliente da rotina operacional de um restaurante. Além da interface de cardápio, o projeto reúne gestão administrativa, atendimento em salão, PDV e acompanhamento de produção, explorando recursos do ecossistema Next.js e Firebase em um cenário fullstack.

---

Desenvolvido por **Augusto Sousa**.

[Repositório GitHub](https://github.com/Augusto9237/amazon-food)
