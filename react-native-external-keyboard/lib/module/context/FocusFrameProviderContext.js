"use strict";

import React, { useMemo } from 'react';
import { createContext, useContext, useState } from 'react';
import { jsx as _jsx } from "react/jsx-runtime";
const FocusFrameProviderContext = /*#__PURE__*/createContext(undefined);
export const useFocusFrameContext = () => useContext(FocusFrameProviderContext);
export const FrameProvider = ({
  children
}) => {
  const [hasFocusLock, setHasFocusLock] = useState(false);
  const [focusLockId, setFocusLockId] = useState(null);
  const state = useMemo(() => ({
    hasFocusLock,
    focusLockId,
    setHasFocusLock,
    setFocusLockId
  }), [hasFocusLock, focusLockId, setHasFocusLock, setFocusLockId]);
  return /*#__PURE__*/_jsx(FocusFrameProviderContext.Provider, {
    value: state,
    children: children
  });
};
//# sourceMappingURL=FocusFrameProviderContext.js.map