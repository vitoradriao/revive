import React from 'react';
import { Text } from 'react-native';
import { expect, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Disclosure } from './editorial';

test('não renderiza o conteúdo recolhido', async () => {
  await render(<Disclosure title="Detalhes"><Text>Conteúdo</Text></Disclosure>);
  expect(screen.queryByText('Conteúdo', { includeHiddenElements: true })).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Detalhes' }));
  expect(screen.getByText('Conteúdo')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Detalhes' }));
  expect(screen.queryByText('Conteúdo', { includeHiddenElements: true })).toBeNull();
});
