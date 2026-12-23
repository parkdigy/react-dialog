# @pdg/react-dialog

Typescript React Dialog Module

## 설치
```
npm install -D @pdg/react-dialog
```

## 추가 패키지 설치
```
npm install -D @emotion/react @emotion/styled @mui/icons-material @mui/material @pdg/react-hook
```

## 다이얼로그 전체 닫기

`DialogContextProvider` 내부에서 `useDialogCommands`를 사용해 해당 Provider가 관리하는 다이얼로그를 모두 닫을 수 있습니다. 각 다이얼로그의 `onClose`가 호출됩니다.

```tsx
import { useDialogCommands } from '@pdg/react-dialog';

function CloseAllButton() {
  const { closeAll } = useDialogCommands();
  return <button onClick={closeAll}>모두 닫기</button>;
}
```
