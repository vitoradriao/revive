import { Alert } from 'react-native';
import { renderHook } from '@testing-library/react-native';
import { beforeEach, expect, it, jest } from '@jest/globals';
import { useDiscardGuard } from './use-discard-guard';

const mockDispatch = jest.fn();
const mockPrevent = jest.fn<(dirty: boolean, callback: (event: { data: { action: { type: string } } }) => void) => void>();
jest.mock('expo-router/react-navigation', () => ({ useNavigation: () => ({ dispatch: mockDispatch }), usePreventRemove: (...args: Parameters<typeof mockPrevent>) => mockPrevent(...args) }));
const action = { type: 'GO_BACK' };
const leave = () => mockPrevent.mock.calls[mockPrevent.mock.calls.length - 1]![1]({ data: { action } });
beforeEach(() => { jest.clearAllMocks(); jest.spyOn(Alert, 'alert').mockImplementation(() => undefined); });

it('só intercepta a saída com alterações e sai apenas ao descartar', async () => {
  const view = await renderHook((dirty: boolean) => useDiscardGuard(dirty), { initialProps: false });
  expect(mockPrevent).toHaveBeenLastCalledWith(false, expect.any(Function));
  await view.rerender(true);
  expect(mockPrevent).toHaveBeenLastCalledWith(true, expect.any(Function));
  leave();
  expect(Alert.alert).toHaveBeenCalledWith('Descartar alterações?', expect.any(String), expect.any(Array));
  expect(mockDispatch).not.toHaveBeenCalled();
  jest.mocked(Alert.alert).mock.calls[0]![2]!.find(button => button.text === 'Descartar')!.onPress!();
  expect(mockDispatch).toHaveBeenCalledWith(action);
});

it('não pergunta depois de salvar', async () => {
  const view = await renderHook(() => useDiscardGuard(true));
  view.result.current();
  leave();
  expect(Alert.alert).not.toHaveBeenCalled();
  expect(mockDispatch).toHaveBeenCalledWith(action);
});
