"use strict";

import React from 'react';
import { FrameProvider } from '../../../context/FocusFrameProviderContext';
import { KeyboardFocusLockBase } from '../KeyboardFocusLockBase/KeyboardFocusLockBase';
import { jsx as _jsx } from "react/jsx-runtime";
export const FocusFrame = /*#__PURE__*/React.memo(({
  lockDisabled = false,
  ...props
}) => {
  return /*#__PURE__*/_jsx(FrameProvider, {
    children: /*#__PURE__*/_jsx(KeyboardFocusLockBase, {
      ...props,
      componentType: 1,
      lockDisabled: lockDisabled
    })
  });
});
//# sourceMappingURL=FocusFrame.android.js.map