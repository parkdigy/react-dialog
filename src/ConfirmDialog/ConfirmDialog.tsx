import React, { useMemo, useRef } from 'react';
import { type ConfirmDialogCommands, type ConfirmDialogProps as Props } from './ConfirmDialog.types';
import { Dialog, type DialogCommands } from '../Dialog';
import { DialogActionButton } from '../DialogActionButton';
import { Box } from '@mui/material';
import { useForwardRef } from '@pdg/react-hook';

const ConfirmDialog = ({
  ref,
  content,
  color,
  style,
  maxWidth = 'xs',
  confirmButtonLabel = '확인',
  confirmButtonProps,
  cancelButtonLabel = '취소',
  cancelButtonProps,
  onShow,
  onClose,
  onConfirm,
  onCancel,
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
    (): ConfirmDialogCommands => ({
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
      maxWidth={maxWidth}
      color={color}
      escapeClose={true}
      style={{ zIndex: 1399, ...style }}
      onShow={() => onShow && onShow()}
      onClose={() => onClose && onClose()}
      onRequestClose={() => onCancel && onCancel(commands)}
      {...props}
      content={<Box sx={{ textAlign: 'center', py: 2, fontSize: 14 }}>{content}</Box>}
      actions={
        <>
          <DialogActionButton
            variant='contained'
            size='large'
            style={{ flex: 1, color: '#fff', backgroundColor: '#9f9f9f' }}
            {...cancelButtonProps}
            onClick={() => onCancel && onCancel(commands)}
          >
            {cancelButtonLabel}
          </DialogActionButton>
          <DialogActionButton
            variant='contained'
            size='large'
            color={color}
            style={{ flex: 1 }}
            {...confirmButtonProps}
            onClick={() => onConfirm && onConfirm(commands)}
          >
            {confirmButtonLabel}
          </DialogActionButton>
        </>
      }
    />
  );
};
export default ConfirmDialog;
