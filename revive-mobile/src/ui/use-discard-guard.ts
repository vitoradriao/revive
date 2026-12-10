import { useRef } from 'react';
import { Alert } from 'react-native';
import { useNavigation, usePreventRemove } from 'expo-router/react-navigation';

/** Pergunta antes de sair com texto não salvo. Chame o retorno ao salvar, antes de navegar. */
export function useDiscardGuard(dirty: boolean) {
  const navigation = useNavigation();
  const saved = useRef(false);
  usePreventRemove(dirty, ({ data }) => {
    if (saved.current) return navigation.dispatch(data.action);
    Alert.alert('Descartar alterações?', 'O que você preencheu será perdido.', [
      { text: 'Continuar editando', style: 'cancel' },
      { text: 'Descartar', style: 'destructive', onPress: () => navigation.dispatch(data.action) },
    ]);
  });
  return () => { saved.current = true; };
}
