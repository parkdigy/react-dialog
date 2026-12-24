import React from 'react';
import { type DialogProps as Props } from './Dialog.types';
type DialogType = typeof Dialog & {
    readonly setDisableEnforceFocus: (disabled: boolean) => void;
};
declare const Dialog: ({ ref, content, contentProps, color, titleIcon: initTitleIcon, title, titleProps, subTitle, actions, margin, hideClose, autoClose, backdropClose, escapeClose, maxWidth: initMaxWidth, slotProps: initSlotProps, fullHeight, disableEnforceFocus: initDisableEnforceFocus, onShow, onRequestClose: initOnRequestClose, onClose: initOnClose, onCommands, ...otherProps }: Props) => React.JSX.Element;
declare const _default: DialogType;
export default _default;
