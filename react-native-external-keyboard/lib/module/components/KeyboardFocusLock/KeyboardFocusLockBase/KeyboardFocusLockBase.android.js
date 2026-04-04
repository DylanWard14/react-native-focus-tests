"use strict";

import React from 'react';
import ExternalKeyboardLockView from '../../../nativeSpec/ExternalKeyboardLockViewNativeComponent';
import { jsx as _jsx } from "react/jsx-runtime";
export const KeyboardFocusLockBase = /*#__PURE__*/React.memo(({
  lockDisabled = false,
  componentType = 0,
  ...props
}) => {
  return /*#__PURE__*/_jsx(ExternalKeyboardLockView, {
    ...props,
    componentType: componentType,
    lockDisabled: lockDisabled
  });
});
//# sourceMappingURL=KeyboardFocusLockBase.android.js.map