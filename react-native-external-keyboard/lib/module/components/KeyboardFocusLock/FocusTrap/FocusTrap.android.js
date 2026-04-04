"use strict";

import React from 'react';
import { FocusTrapMountWrapper } from './FocusTrapMountWrapper';
import { KeyboardFocusLockBase } from '../KeyboardFocusLockBase/KeyboardFocusLockBase';
import { jsx as _jsx } from "react/jsx-runtime";
export const FocusTrap = /*#__PURE__*/React.memo(({
  lockDisabled = false,
  ...props
}) => /*#__PURE__*/_jsx(FocusTrapMountWrapper, {
  children: /*#__PURE__*/_jsx(KeyboardFocusLockBase, {
    ...props,
    componentType: 0,
    lockDisabled: lockDisabled
  })
}));
//# sourceMappingURL=FocusTrap.android.js.map