# Estado da implementação

Atualizado em **16/10/2026**, main `e454726`. Consultar a [matriz por plataforma](../../docs/matriz-paridade.md) para código, integração, ambiente e homologação; a [issue #10](https://github.com/vitoradriao/revive/issues/10) mantém a fila e as dependências.

## Integrado no código mobile/API

- Expo SDK 57/React Native, autenticação própria v2, access em memória e refresh no SecureStore; rotação, revogação e isolamento de sessão.
- SQLite versionado por conta e intenções persistidas antes da rede; mutação/recibo idempotente atômicos no servidor. [Sincronização](../../docs/mobile-sync.md), [migrations SQLite](sqlite-migrations.md), issues #8/#13/#14 encerradas.
- Cadastro/detalhe/exclusão, [edição e arquivamento](../../docs/habit-edit-archive.md) com revisão e economia prospectiva.
- [Progresso histórico](progresso-historico.md), conquistas permanentes e dias distintos com check-in.
- [Check-in rápido](quick-checkin-validation.md), diário, recaídas e metas com fila/recuperação.
- [Consulta/correção completa do diário](diary-validation.md), conflitos e dependência de criação pendente; #22 encerrada pelo PR #48.
- [Vontades descritivas](urge-events-validation.md), consulta paginada e calendário textual; #25 encerrada pelo PR #49.
- [Lembrete local](local-reminders-validation.md) com horário por conta e entrada protegida no check-in.
- Bloqueio biométrico local opcional e proteção de prévia/captura; #23 encerrada pelo PR #40. Proteção de janela não significa criptografia SQLite.
- [Recuperação de senha](../../docs/password-recovery.md), exclusão transacional de conta e base de registro de dispositivos.
- Exportação fixa CSV/JSON e relatório imprimível. Seleção de período/campos ainda é #27; resumo canônico ainda é #26.

## Ambiente habilitado e homologação

Código integrado não comprova habilitação das migrations/SMTP no ambiente atual. Registros de publicação e de Supabase são datados; não executar SQL de produção por consequência desta documentação.

- Android: [#18](quick-checkin-validation.md) e [#19](local-reminders-validation.md) têm aceites físicos no Moto G52/Android 13; [recovery](../../docs/password-recovery.md) tem aceite externo/Android específico.
- Vontades: [matriz física de 13/10](urge-events-android-validation.md) comprova seus cenários com backend/contas descartáveis. A alteração de fonte/densidade durante execução falhou e está na [#50](https://github.com/vitoradriao/revive/issues/50).
- Edição/archive e diário corrigível têm PostgreSQL/SQLite reais e testes de interface; os roteiros físicos complementares continuam no [gate #7](https://github.com/vitoradriao/revive/issues/7).
- iOS: build e homologação física não demonstrados para esta versão. Compartilhar código não amplia evidência Android.
- Push remoto exige worker, FCM/APNs e receipts; lembretes locais não demonstram esse serviço.
- Privacidade, suporte/exclusão públicos e distribuição continuam no [checklist de release](release-checklist.md).

## Pendências atuais

- [#26](https://github.com/vitoradriao/revive/issues/26) resumo semanal e [#27](https://github.com/vitoradriao/revive/issues/27) exportação seletiva para ambas plataformas.
- [#65](https://github.com/vitoradriao/revive/issues/65) motivo privado, [#66](https://github.com/vitoradriao/revive/issues/66) preferências, [#67](https://github.com/vitoradriao/revive/issues/67) introdução e [#68](https://github.com/vitoradriao/revive/issues/68) busca/perguntas.
- [#53](https://github.com/vitoradriao/revive/issues/53) identidade visual: PR #54 aberto, sem integração na main desta consulta.
- Paridade web #57–#64 e homologação integrada #7, conforme a matriz.
- Tempo recuperado #69 é descoberta; não implementar contador automaticamente nem bloquear as outras entregas.

Atomicidade, persistência antes do envio, baseline e biometria já entregues não são novas histórias. Incremental global e biblioteca editorial citados em anotações antigas não foram promovidos automaticamente ao escopo atual.

<details>
<summary>Snapshot anterior de documentação preservado para rastreabilidade</summary>

O texto abaixo mistura fundações antigas e adendos datados. Suas antigas “próximas histórias” não representam a fila atual; consultar o estado acima e a matriz.

# Estado da implementação

## Entregue no repositório

- Fundação Expo SDK 57, React Native, TypeScript estrito e Expo Router.
- Login e cadastro v2, access token curto em memória, refresh token no SecureStore, rotação, revogação e detecção de reutilização.
- Bootstrap consolidado e dashboard.
- Cadastro, detalhe e exclusão confirmada de hábitos.
- Edição online com revisão/conflito, economia prospectiva e arquivamento reversível; [contrato e validação](../../docs/habit-edit-archive.md).
- Check-in, registro diário e recaída com timestamp/fuso.
- Check-in rápido na Jornada e entrada navegável, com reflexão opcional, seleção por conta, consulta do dia e recibo durável; [contrato, testes e aceite pendente em aparelho](quick-checkin-validation.md).
- Criação, conclusão e exclusão de metas.
- Snapshot SQLite por usuário, fila offline e backoff. A idempotência do servidor ainda precisa de atomicidade antes do beta (ver pendências abaixo).
- Restauração offline preservando sessão em falhas de rede e refresh concorrente único.
- Calendário, conquistas e tela de recuperação de falhas de sincronização.
- Indicadores, exportação CSV/JSON e relatório imprimível.
- Lembrete local com horário/preferência por conta, reconciliação nativa, canal Android e entrada allowlisted no check-in após sessão/desbloqueio; [contrato e homologação](local-reminders-validation.md).
- Exclusão transacional de conta e base de registro de dispositivos para push.
- Contratos OpenAPI, testes mobile/API, fluxo Maestro inicial e checklist de release.

## Depende de ambiente ou decisão externa

- Migrations de metas, sessões e autor aplicadas no desenvolvimento `upqlaeqdaobzrepamnvs`; demais ambientes pendentes.
- Chave de servidor validada no backend local e restrição das tabelas aplicada no desenvolvimento. Configurar essa chave também no servidor de cada ambiente antes de promover as migrations.
- Identificadores Android/iOS configurados como `com.reviveapp.revive`; API de desenvolvimento publicada em `https://revive-beryl.vercel.app/api`. Proprietário Expo/EAS: `reviveapp`.
- APK Android preview gerado no EAS (build `2a7c9894-bfa6-4f2a-8a0b-a631a33c403c`, FINISHED). Executar testes em aparelho real; build e testes iOS ainda pendentes.
- Publicar a página web de solicitação de exclusão e a política de privacidade.
- Configurar FCM/APNs, projeto EAS e um worker de envio/receipts antes de habilitar push remoto.

## Próximas histórias de produto

- Tornar atômicos a mutação de negócio e o armazenamento da resposta idempotente no backend. A reserva atual pode ser removida após gravação parcial; não considerar a garantia de envio único concluída.
- Persistir a intenção antes do primeiro envio online e testar encerramento do processo durante envio.
- Revisar revogação de access tokens, concorrência de rotação e troca de conta durante sincronização.
- Biblioteca editorial de dicas com revisão de conteúdo.
- Sincronização incremental por `updated_at`.
- Testes E2E autenticados e suíte de modo avião em aparelho.
- Bloqueio biométrico opcional e telemetria redigida.

## Verificação local e bloqueios de distribuição

- Testes automatizados usam mocks; não equivalem a validação no banco ou em dispositivo.
- SQL remoto aplicado no desenvolvimento em 06/09/2026 (07/09 UTC). API e painel publicados na Vercel e validados por HTTPS; APK Android gerado para instalação interna naquela data. Para baixar a pré-versão disponível, consulte o [guia Android](../README.md#apk-de-avaliação). Evidências em `supabase-development-validation.md` e `deployment-validation.md`.

## Acompanhamento das pendências

- [Validação Android em aparelho](https://github.com/vitoradriao/revive/issues/7).
- [Atomicidade da sincronização](https://github.com/vitoradriao/revive/issues/8).
- [Esquema base do banco](https://github.com/vitoradriao/revive/issues/6).

Os registros de publicação citados acima são evidências datadas. Para a validação automatizada atual, consulte o [GitHub Actions](https://github.com/vitoradriao/revive/actions/workflows/tests.yml).

## Diario completo e correcao (#22)

Consulta por habito/periodo com paginacao, detalhe completo, correcao offline dependente, revision/updated_at e conflito com reaplicacao manual. [Contratos, evidencias e rollout](diary-validation.md). SQL remoto e homologacao Android complementar nao executados nesta entrega.

## Vontades no mobile (#25)

Formulário descritivo com intensidade 0–10, gatilhos e campos opcionais; criação durável, recibos locais e consulta paginada por hábito/período/fuso. O calendário distingue check-ins, vontades e recaídas por texto. [Contrato e validação](urge-events-validation.md); [homologação Android de 13/10/2026](urge-events-android-validation.md) com SQLite/PostgreSQL reais, offline, processo morto, fusos, arquivamento e contas sintéticas. Gate #7 permanece aberto: alteração de configuração em execução falhou (#50), e os demais aceites pendentes estão explícitos. Não houve SQL de produção nesta execução.


</details>
