# REVIVE Mobile

Aplicativo Expo/React Native integrado à API do REVIVE, com acompanhamento de hábitos, metas, registros, indicadores e sincronização local.

[Projeto principal](../README.md) · [Arquitetura](docs/adr-0001-mobile-architecture.md) · [Contratos da API](docs/api-contracts.md) · [Pendências](docs/implementation-status.md)

Nova identidade visual: [17 telas implementadas, validação e teste no Android](docs/identidade-visual-v2.md).

## APK de avaliação

**[Baixar APK Android (115 MB)](https://github.com/vitoradriao/revive/releases/download/banca-2026-11-19/app-release.apk)** · [Notas da versão](https://github.com/vitoradriao/revive/releases/tag/banca-2026-11-19) · [SHA-256](https://github.com/vitoradriao/revive/releases/download/banca-2026-11-19/SHA256SUMS.txt)

Esta pré-versão de **19/11/2026** foi preparada para avaliação acadêmica. O pacote `com.reviveapp.revive.banca` pode ser instalado ao lado do aplicativo normal. Ele usa a API de desenvolvimento e pode não incluir mudanças recentes da `main`.

No Android, abra o arquivo `app-release.apk` para iniciar a instalação. Use uma conta de teste e dados fictícios. A [issue #7](https://github.com/vitoradriao/revive/issues/7) acompanha a validação em aparelhos físicos.

## Desenvolvimento

Use Node.js 22 e npm. Nesta pasta:

```bash
npm ci
```

Copie `.env.example` para `.env.local` e preencha `EXPO_PUBLIC_API_URL` com a URL da API, incluindo `/api`. O ambiente de desenvolvimento publicado usa `https://revive-beryl.vercel.app/api`.

Em um aparelho físico, `localhost` aponta para o próprio aparelho. Para uma API local, use o IP da máquina na rede. As variáveis `EXPO_PUBLIC_*` entram no aplicativo: nunca adicione chaves privilegiadas do Supabase.

## Android local no Windows

Os comandos abaixo usam PowerShell, Android SDK e um JDK compatível. Consulte a [preparação do ambiente Android](docs/android-local.md), incluindo os requisitos de assinatura, antes de gerar o aplicativo.

| Comando | Resultado |
| --- | --- |
| `npm run android:setup` | Prepara o projeto Android local |
| `npm run android` | Instala o Revive Dev e inicia o Metro |
| `npm run android:studio` | Abre o projeto preparado no Android Studio |
| `npm run android:apk` | Gera `output/revive-local.apk` |

Os atalhos **Testar no Android.cmd**, **Abrir Android Studio.cmd** e **Gerar APK.cmd** executam os fluxos correspondentes. Após instalar uma versão de desenvolvimento, `npm start` inicia o servidor para atualizações de JavaScript.

## Gerar um novo APK pelo EAS

O projeto EAS é `@reviveapp/revive-mobile`. Para gerar um novo APK pelo perfil `preview`, execute nesta pasta, em PowerShell, com acesso autorizado ao projeto:

```powershell
$env:EAS_NO_VCS = '1'
$env:EAS_PROJECT_ROOT = (Get-Location).Path
npx eas-cli build --platform android --profile preview
```

A assinatura desse fluxo é gerenciada pelo EAS. Consulte o [checklist de release](docs/release-checklist.md) antes de distribuir novas versões.

## Validação

```bash
npm run validate
```

O comando verifica tipos TypeScript, lint e testes Jest. Também é possível executar `npm run typecheck`, `npm run lint` e `npm test` separadamente. O mesmo fluxo é executado no job mobile do [GitHub Actions](https://github.com/vitoradriao/revive/actions/workflows/tests.yml).

## Dados locais e limitações

- Access token em memória e refresh token no SecureStore.
- Cache SQLite e fila offline separados por usuário.
- Mutações duráveis, idempotência e recuperação: [sincronização mobile](../docs/mobile-sync.md).
- Migração e recuperação do banco local: [guia SQLite](docs/sqlite-migrations.md).
- A atomicidade das mutações e respostas idempotentes foi integrada no [PR #34](https://github.com/vitoradriao/revive/pull/34); a homologação física continua na [Issue #7](https://github.com/vitoradriao/revive/issues/7).
- Exportação seletiva: [dependências, contratos e testes preparatórios](docs/exportacao-seletiva-plano.md); o recurso completo ainda depende da [Issue #27](https://github.com/vitoradriao/revive/issues/27).
- Testes automatizados não substituem a validação em aparelho ou banco real.

Veja o [estado da implementação](docs/implementation-status.md) e siga o [fluxo de contribuição](../CONTRIBUTING.md).

Consulta e correcao do diario: [contrato, evidencias e rollout](docs/diary-validation.md).

Registro e histórico de vontades: [contrato, evidências e homologação](docs/urge-events-validation.md).
