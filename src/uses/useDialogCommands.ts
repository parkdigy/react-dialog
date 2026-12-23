import { useContext } from 'react';
import DialogContext from '../DialogContext';

export default function useDialogCommands(): { closeAll: () => void } {
  const value = useContext(DialogContext);
  if (Object.keys(value).length === 0) {
    throw new Error('useDialogCommands should be used within DialogContext.Provider');
  }
  return { closeAll: value.closeAll };
}
