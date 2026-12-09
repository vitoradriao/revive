# Trabalhar no REVIVE

Aplicativo de apoio à recuperação de vícios: API Express (`index.js`, `mobile-api.js`), painel React (`revive-painel/src`), app Expo (`revive-mobile`) e migrações (`supabase/migrations`). Documentação em `docs/README.md`; processo em `CONTRIBUTING.md`.

## Verificação

Rode o que cobre a área alterada antes de abrir o PR:

| Área | Comandos |
|---|---|
| API ou painel | `npm run validate` |
| Mobile | `npm run validate --prefix revive-mobile` |
| Documentação | `npm run check:docs`, depois de adicionar os arquivos novos ao índice do Git |

Relate no PR o que foi testado e o que não foi. Testes em aparelho e em banco real são registrados à parte.

## Limites

- Trabalhe numa branch própria; nunca faça push na `main`, merge, tag ou release.
- Mantenha os textos da interface em português e os contratos existentes da API.
- No painel, use os serviços de `revive-painel/src/services` e a URL de `src/config/env.js`.
- No mobile, use `src/core/api` e preserve o isolamento de dados por usuário.
- Não use arquivos nativos gerados do mobile como configuração permanente; use `app.config.ts`, plugins e scripts versionados.
- `docs/academico/fase-02` é histórico: não oriente mudanças por ele sem conferir o código atual.
- Nunca adicione segredos, tokens ou chaves privilegiadas em clientes, logs ou arquivos versionados.
