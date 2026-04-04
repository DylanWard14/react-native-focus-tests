"use strict";

import React from 'react';
import { KeyboardFocusGroupNative } from '../../nativeSpec';
import { useOnFocusChange } from '../../utils/useOnFocusChange';
import { useFocusStyle } from '../../utils/useFocusStyle';
import { jsx as _jsx } from "react/jsx-runtime";
export const KeyboardFocusGroup = /*#__PURE__*/React.memo(props => {
  const {
    containerFocusedStyle: focusStyle,
    onFocusChangeHandler
  } = useFocusStyle({
    onFocusChange: props.onFocusChange,
    containerFocusStyle: props.focusStyle
  });
  const onGroupFocusChangeHandler = useOnFocusChange({
    ...props,
    onFocusChange: onFocusChangeHandler
  });
  return /*#__PURE__*/_jsx(KeyboardFocusGroupNative, {
    ...props,
    style: [props.style, focusStyle],
    onGroupFocusChange: onGroupFocusChangeHandler
  });
});
//# sourceMappingURL=KeyboardFocusGroup.android.js.map