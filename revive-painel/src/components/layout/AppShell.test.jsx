import React from 'react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import AppShell from './AppShell';

vi.mock('../../contexts/UIContext', () => ({ useUI: () => ({ confirmModal: {} }) }));
vi.mock('../../contexts/DataContext', () => ({ useData: () => ({}) }));
vi.mock('../../contexts/AuthContext', () => ({ useAuth: () => ({}) }));
vi.mock('../../contexts/OfflineContext', () => ({ useOffline: () => ({ queue: [] }) }));
vi.mock('./Header', () => ({ default: () => null }));
vi.mock('./NavBar', () => ({ default: () => null }));
vi.mock('../ui/ConfirmModal', () => ({ default: () => null }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('rola ao navegar, mas não ao voltar ou renderizar a mesma rota', () => {
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  function Navigation() {
    const navigate = useNavigate();
    return <><button onClick={() => navigate('/outra')}>Outra</button><button onClick={() => navigate(-1)}>Voltar</button></>;
  }
  const tree = <MemoryRouter initialEntries={['/']}><Routes><Route element={<AppShell />}><Route path="*" element={<Navigation />} /></Route></Routes></MemoryRouter>;
  const view = render(tree);
  expect(scrollTo).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Outra'));
  expect(scrollTo).toHaveBeenCalledOnce();
  expect(scrollTo).toHaveBeenCalledWith(0, 0);
  scrollTo.mockClear();
  view.rerender(tree);
  expect(scrollTo).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Voltar'));
  expect(scrollTo).not.toHaveBeenCalled();
});
