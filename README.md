# ![REVIVE — Um dia de cada vez. Telas de check-in, metas e hábitos no Android.](docs/imagens/revive-android.webp)

O **REVIVE** é um aplicativo Android de apoio à recuperação de vícios. Registre seu humor, acompanhe os dias de abstinência e defina metas. O diário sincroniza os registros quando a conexão volta.

**[Baixar APK](https://github.com/vitoradriao/revive/releases/download/banca-2026-11-19/app-release.apk)** · [Guia Android](revive-mobile/README.md) · [Documentação](docs/README.md)

## Como testar no Android

O [APK de 19/11/2026](https://github.com/vitoradriao/revive/releases/tag/banca-2026-11-19) é uma **pré-versão para avaliação acadêmica**. Ele instala o REVIVE separadamente e pode não incluir as mudanças mais recentes. Consulte o [roteiro de avaliação](docs/guia-avaliacao.md) e use **dados fictícios**. O aplicativo e o [painel web](https://revive-beryl.vercel.app) compartilham o banco de desenvolvimento.

1. Em [Hábitos](docs/imagens/habitos.png), cadastre o hábito e informe a data de início. Para estimar a economia, inclua o gasto diário.
2. Abra o hábito e faça um [check-in](docs/imagens/check-in.png). Escolha o humor do dia e, se quiser, escreva uma reflexão.
3. Em [Metas](docs/imagens/metas.png), defina um objetivo, como passar sete dias sem fumar. Depois de dois dias, o aplicativo mostra 29% da meta cumprida.

Na aba **Insights**, compare a sequência atual com o recorde de abstinência. Registrar uma recaída não apaga as conquistas anteriores.

O REVIVE é um Projeto Integrador da UniEvangélica e não substitui o acompanhamento profissional.

## Arquitetura

O painel e o aplicativo usam a mesma API REST. Somente o servidor acessa o Supabase com credenciais privilegiadas.

| Componente | Tecnologias | Código |
| --- | --- | --- |
| Aplicativo Android | React Native, Expo e SQLite | [`revive-mobile/`](revive-mobile/) |
| Painel web | React e Vite | [`revive-painel/`](revive-painel/) |
| API | Node.js e Express | [`index.js`](index.js) e [`mobile-api.js`](mobile-api.js) |
| Banco de dados | PostgreSQL no Supabase | [`supabase/`](supabase/) |

O aplicativo mantém uma [fila de sincronização por usuário](docs/mobile-sync.md) para registros feitos sem conexão. Consulte os [fluxos de arquitetura](docs/arquitetura-fluxograma.md), os [limites do modo offline no painel](docs/web-offline.md) e a [disponibilidade por plataforma](docs/matriz-paridade.md).

## Execução local

Para iniciar a API e o painel, use **Node.js 22**, npm, Git e um projeto Supabase.

```bash
git clone https://github.com/vitoradriao/revive.git
cd revive
npm ci
npm ci --prefix revive-painel
```

1. Siga o [guia de migrações](supabase/README.md) para preparar um banco vazio ou atualizar um banco existente.
2. Copie [`.env.example`](.env.example) para `.env` na raiz e preencha as variáveis da API conforme o [guia de instalação](docs/instalacao.md).
3. Para testar o login local, confira os [requisitos das sessões web](docs/web-sessions.md) e defina `WEB_AUTH_ENABLED=true` no `.env` após aplicar as migrações.

```bash
npm run dev:stack
```

Abra o [painel local](http://localhost:5173) e consulte a [documentação da API](http://localhost:3000/api/docs). O [guia Android](revive-mobile/README.md) explica como conectar o aplicativo à API local.

## Testes

[![Testes na branch main](https://github.com/vitoradriao/revive/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/vitoradriao/revive/actions/workflows/tests.yml)

```bash
# Documentação, testes da API e do painel, build web
npm run validate

# Tipos, lint e testes do aplicativo
npm ci --prefix revive-mobile
npm run validate --prefix revive-mobile
```

Para verificar apenas os links locais, execute `npm run check:docs`. Os testes unitários e HTTP usam dados fictícios. A suíte de integração com PostgreSQL usa um banco descartável. Consulte o [guia de testes](docs/testes.md) e o [acompanhamento da validação em aparelhos Android](https://github.com/vitoradriao/revive/issues/7).

## Contribuição

Consulte o [roadmap](docs/roadmap.md) e as [issues](https://github.com/vitoradriao/revive/issues) para escolher uma tarefa. O [guia de contribuição](CONTRIBUTING.md) descreve o fluxo de revisão por [pull requests](https://github.com/vitoradriao/revive/pulls).

As [entregas acadêmicas](docs/academico/fase-02/README.md) reúnem os documentos do semestre. Os arquivos distribuídos pelo projeto estão nas [releases](https://github.com/vitoradriao/revive/releases).
