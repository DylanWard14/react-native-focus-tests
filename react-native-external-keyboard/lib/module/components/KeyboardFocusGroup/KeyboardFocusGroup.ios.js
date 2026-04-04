"use strict";

import React from 'react';
import { KeyboardFocusGroupNative } from '../../nativeSpec';
import { GroupIdentifierContext } from '../../context/GroupIdentifierContext';
import { useOnFocusChange } from '../../utils/useOnFocusChange';
import { useFocusStyle } from '../../utils/useFocusStyle';
import { jsx as _jsx } from "react/jsx-runtime";
export const KeyboardFocusGroup = /*#__PURE__*/React.memo(props => {
  const {
    groupIdentifier
  } = props;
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
  if (!groupIdentifier) return /*#__PURE__*/_jsx(KeyboardFocusGroupNative, {
    ...props,
    style: [props.style, focusStyle],
    onGroupFocusChange: onGroupFocusChangeHandler
  });
  return /*#__PURE__*/_jsx(GroupIdentifierContext.Provider, {
    value: groupIdentifier,
    children: /*#__PURE__*/_jsx(KeyboardFocusGroupNative, {
      ...props,
      style: [props.style, focusStyle],
      onGroupFocusChange: onGroupFocusChangeHandler
    })
  });
});
//# sourceMappingURL=KeyboardFocusGroup.ios.js.map