import React, { useMemo, useRef } from 'react';
import { type AlertDialogCommands, type AlertDialogProps as Props } from './AlertDialog.types';
import { Dialog, type DialogCommands } from '../Dialog';
import { DialogActionButton } from '../DialogActionButton';
import { useForwardRef } from '@pdg/react-hook';
import { Box } from '@mui/material';

const AlertDialog = ({
  ref,
  color = 'primary',
  content,
  style,
  maxWidth = 'xs',
  confirmButtonLabel = '확인',
  confirmButtonProps,
  onCommands,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Ref
   * ******************************************************************************************************************/

  const dialogRef = useRef<DialogCommands>(null);

  /********************************************************************************************************************
   * Commands
   * ******************************************************************************************************************/

  const commands = useMemo(
    (): AlertDialogCommands => ({
      getId: () => dialogRef.current?.getId() || '',
      close: () => dialogRef.current?.close(),
    }),
    []
  );

  useForwardRef(ref, commands, (cmd) => onCommands?.(cmd));

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <Dialog
      ref={dialogRef}
      color={color}
      autoClose
      escapeClose
      maxWidth={maxWidth}
      style={{
        zIndex: 1399,
        ...style,
      }}
      content={
        <Box sx={{ textAlign: 'center', py: 2, fontSize: 14 }} color={color}>
          {content}
        </Box>
      }
      {...props}
      actions={
        <DialogActionButton
          variant='contained'
          size='large'
          style={{ flex: 1, fontWeight: 600 }}
          color={color}
          {...confirmButtonProps}
          onClick={() => dialogRef.current?.close()}
        >
          {confirmButtonLabel}
        </DialogActionButton>
      }
    />
  );
};

export default AlertDialog;
