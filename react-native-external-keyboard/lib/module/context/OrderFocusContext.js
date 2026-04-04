"use strict";

import React, { useContext, useId } from 'react';
import { jsx as _jsx } from "react/jsx-runtime";
export const OrderFocusGroupContext = /*#__PURE__*/React.createContext(undefined);
export const useOrderFocusGroup = () => useContext(OrderFocusGroupContext);
export const KeyboardOrderFocusGroup = ({
  children,
  groupId
}) => {
  const id = useId();
  return /*#__PURE__*/_jsx(OrderFocusGroupContext.Provider, {
    value: groupId ?? id,
    children: children
  });
};
//# sourceMappingURL=OrderFocusContext.js.map