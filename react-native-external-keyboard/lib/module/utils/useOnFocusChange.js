"use strict";

import { useCallback } from 'react';
export const useOnFocusChange = ({
  onFocusChange,
  onFocus,
  onBlur
}) => useCallback(e => {
  onFocusChange?.(e.nativeEvent.isFocused, e?.nativeEvent?.target);
  if (e.nativeEvent.isFocused) {
    onFocus?.();
  } else {
    onBlur?.();
  }
}, [onBlur, onFocus, onFocusChange]);
//# sourceMappingURL=useOnFocusChange.js.map