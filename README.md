# CarÁgua — Saneamento Básico em Caraguatatuba

Site educativo e cidadão sobre saneamento básico, meio ambiente e saúde pública em Caraguatatuba (SP).

O projeto apresenta dados locais, notícias, um mural para relatos da população e um painel de moderação. Também consulta a previsão do tempo em tempo real e destaca alertas de chuva forte.

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Stack](#stack)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Configuração do Supabase](#configuração-do-supabase)
- [Rodando localmente](#rodando-localmente)
- [Perfis de usuário](#perfis-de-usuário)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Fluxos principais](#fluxos-principais)
- [Testes manuais](#testes-manuais)
- [Deploy](#deploy)
- [Solução de problemas](#solução-de-problemas)
- [Equipe](#equipe)

---

## Sobre o projeto

O saneamento básico é fundamental para a saúde pública e para a preservação do meio ambiente. Em Caraguatatuba, os indicadores gerais parecem positivos, mas ainda existem desafios importantes:

- Apenas **78,6% da população** possui coleta de esgoto por rede
- Aproximadamente **5.900 pessoas** utilizam fossas rudimentares
- Cerca de **290 casos** envolvem descarte de esgoto diretamente em rios
- Durante o verão, a população **chega a triplicar**, aumentando a pressão sobre o sistema

Esses problemas contribuem para a poluição dos rios Lagoa e Juqueriquerê, para a contaminação das praias e para danos à vida marinha. A falta de informação também faz com que moradores contribuam involuntariamente para o problema.

O **CarÁgua** foi criado para **informar a população** e **incentivar mudanças de hábito** e maior participação na cobrança por melhorias.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend | React 19 + Vite |
| Roteamento | React Router |
| Backend as a Service | Supabase (Auth, Postgres, Storage) |
| Estilização | CSS puro (por componente) |
| Ícones | React Icons (`react-icons/fa6` e `react-icons/io5`) |
| Gráficos | Chart.js (via componentes próprios) |
| Clima | [Open-Meteo](https://open-meteo.com/) (gratuita, sem chave) |

---

## Funcionalidades

### Autenticação
- Cadastro com nome, e-mail e senha
- Login, logout e recuperação de senha por e-mail
- Perfis: **Usuário**, **Moderador** e **Admin**
- RLS (Row Level Security) garante que cada perfil só acessa o que pode

### Educação (Saneamento)
- 4 pilares: **Água**, **Esgoto**, **Drenagem** e **Resíduos**
- Texto introdutório por pilar
- Gráficos dinâmicos (pizza, barra, linha) gerenciados pelo admin
- 3 seções dinâmicas por pilar:
  - **Impactos gerais** (ambientais + saúde)
  - **Impactos de saúde detalhados** (problema → solução)
  - **Ações saudáveis** (o que o cidadão pode fazer + descarte correto)

### Notícias
- Lista de notícias com busca
- CRUD completo pelo painel administrativo (admin e moderador)

### Mural Cidadão
- Publicação de relatos, ocorrências, protestos e observações sobre o clima
- Filtro por tipo + busca textual
- **Moderação:** posts de usuários comuns nascem como `pendente` e só aparecem para todos após aprovação
- **Denúncia:** qualquer usuário pode denunciar um post; a denúncia vai para a fila de moderação
- **Comentários:** comentários por post, com exclusão pelo autor ou por moderador
- **Exclusão:** autor pode excluir o próprio post; moderador/admin pode excluir qualquer um

### Clima
- Previsão do tempo em Caraguatatuba em tempo real (Open-Meteo)
- Alerta de chuva forte exibido:
  - No **header** de todas as páginas (compacto)
  - Como **banner global** quando o nível é `high` ou `medium`
- Destaque visual na aba **Drenagem** quando há alerta

### Painel Administrativo
- **Admin** pode:
  - Criar, editar e excluir notícias
  - Editar textos dos 4 pilares
  - Criar, editar e excluir gráficos (com validação de JSON)
- **Moderador** pode:
  - Moderar posts (aprovar, rejeitar, excluir)
  - Editar notícias
- **Moderação** de posts em `/moderacao`

---

## Acessibilidade 

### Alto Contraste
- Um tema alternativo do site que visa facilitar a visibilidade para com pessoas com baixa visão, dislexia, daltonismo, entre outras peculiaridades

## Variaveis de ambiente

### .Env
- VITE_SUPABASE_URL=https://qzfegnhljcikgjftfrtv.supabase.co
- VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_-7Y8P3XO_YvOEAZSD7FL1w_ltevIqx_
