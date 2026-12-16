/**
 * @file AppShell.jsx
 * @description Shell principal da aplicacao que define a estrutura de layout.
 *
 * Implementa o padrao Composition Pattern do React, compondo os elementos
 * estruturais da aplicacao: Header, NavBar, area de conteudo e camadas de UI
 * globais (modais, toasts, alertas, error boundary).
 *
 * Hierarquia de composicao:
 * - ConfirmModal (overlay global de confirmacao)
 * - Header (cabecalho com logo, usuario e acoes)
 * - Alert (alerta contextual dismissavel)
 * - NavBar (navegacao horizontal com abas)
 * - ErrorBoundary (captura erros de renderizacao dos filhos)
 * - Outlet (conteudo da rota ativa via React Router)
 *
 * O conteudo das rotas e injetado via React Router <Outlet />,
 * permitindo que todas as paginas compartilhem o mesmo layout.
 *
 * Design Pattern: Composition Pattern (composicao de layout)
 *
 * @component
 * @see {@link Header} Cabecalho da aplicacao
 * @see {@link NavBar} Barra de navegacao
 * @see {@link ProtectedRoute} Wrapper de autenticacao que envolve o AppShell
 */

import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Header from './Header';
import NavBar from './NavBar';
import ConfirmModal from '../ui/ConfirmModal';
import ErrorBoundary from '../ui/ErrorBoundary';
import Alert from '../ui/Alert';
import NovoVicioWizard from '../modals/NovoVicioWizard';
import { useUI } from '../../contexts/UIContext';
import { useData } from '../../contexts/DataContext';
import { useOffline } from '../../contexts/OfflineContext';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Layout principal que envolve todas as paginas autenticadas da aplicacao.
 *
 * Consome o UIContext para obter o estado do modal de confirmacao e alertas.
 * A area de conteudo utiliza max-w-7xl para limitar a largura em telas grandes
 * e padding responsivo (px-4 em mobile, px-8 em desktop).
 *
 * @returns {JSX.Element} Estrutura de layout com Header, NavBar, Outlet e camadas de UI
 */
const AppShell = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);
  const {
    confirmModal,
    alert,
    setAlert,
    isNewAddictionOpen,
    closeNewAddictionWizard
  } = useUI();
  const { createAddiction, checkCreatedAddictions } = useData();
  const { token, user, restoreSession } = useAuth();
  const offline = useOffline();

  return (
    <div className="min-h-screen text-app relative">
      <ConfirmModal {...confirmModal} />
      {isNewAddictionOpen && <NovoVicioWizard
        key={user?.id || token}
        isOpen
        onClose={closeNewAddictionWizard}
        onSubmit={createAddiction}
        onCheckHabits={checkCreatedAddictions}
      />}
      <div className="revive-app-frame" inert={isNewAddictionOpen}>
        <NavBar variant="sidebar" />
        <main className="revive-shell max-[1100px]:overflow-visible">
          <Header />
          <div className="revive-content">
            <NavBar />
            <aside role="status" className="surface-sand rounded-xl p-3 mb-4">
              {offline.localOnly ? 'Modo local: os dados podem estar incompletos.' : 'Cópia local e sincronização'}
              {' · '}{offline.queue.length} {offline.queue.length === 1 ? 'pendência' : 'pendências'}.{' '}
              <Link to="/sincronizacao" className="underline">Ver sincronização</Link>
              {offline.error && <p role="alert">{offline.error.message}</p>}
              {!token && <button className="underline ml-3" onClick={restoreSession}>Restaurar sessão</button>}
            </aside>
            {alert && <Alert type={alert.type} onClose={() => setAlert(null)}>{alert.message}</Alert>}
            <ErrorBoundary>
              <React.Suspense fallback={<p role="status">Carregando página…</p>}>
                <Outlet />
              </React.Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppShell;
