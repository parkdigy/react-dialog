const React = require('react');
const refs = [];
let state = [];
let refIndex = 0;
jest.spyOn(React, 'useRef').mockImplementation((value) => {
  const index = refIndex++;
  return (refs[index] ??= { current: value });
});
jest.spyOn(React, 'useState').mockImplementation(() => [state, (update) => {
  state = typeof update === 'function' ? update(state) : update;
}]);
jest.spyOn(React, 'useCallback').mockImplementation((callback) => callback);
jest.mock('../src/AlertDialog', () => ({ AlertDialog: () => null }));
jest.mock('../src/ConfirmDialog', () => ({ ConfirmDialog: () => null }));
jest.mock('../src/DialogErrorBoundary', () => ({ __esModule: true, default: () => null }));
const Provider = require('../src/DialogContextProvider/DialogContextProvider').default;

function render() {
  refIndex = 0;
  return Provider({ children: null }).props.value;
}

test('closes all managed dialogs once and retains dialogs opened by a close callback', () => {
  const api = render();
  const alertClose = jest.fn(() => api.alertDialog({ content: 'new' }));
  const confirmClose = jest.fn();
  const customClose = jest.fn();
  api.alertDialog({ content: 'alert', onClose: alertClose });
  api.confirmDialog({ content: 'confirm', onClose: confirmClose });
  api.pushDialog(() => null, { onClose: customClose });
  const oldDialogs = [...state];
  api.closeAll();
  expect(state).toHaveLength(1);
  expect(alertClose).toHaveBeenCalledTimes(1);
  expect(confirmClose).toHaveBeenCalledTimes(1);
  expect(customClose).toHaveBeenCalledTimes(1);
  oldDialogs[0].props.onClose();
  oldDialogs[1].props.onClose();
  oldDialogs[2].props.children.props.onClose();
  expect(alertClose).toHaveBeenCalledTimes(1);
  expect(confirmClose).toHaveBeenCalledTimes(1);
  expect(customClose).toHaveBeenCalledTimes(1);
  api.closeAll();
  expect(state).toHaveLength(0);
});
