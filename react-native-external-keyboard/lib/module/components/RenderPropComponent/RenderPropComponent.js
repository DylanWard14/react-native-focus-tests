"use strict";

import React from 'react';
import { jsx as _jsx } from "react/jsx-runtime";
export const RenderPropComponent = ({
  render
}) => {
  if (/*#__PURE__*/React.isValidElement(render)) {
    return render;
  } else if (typeof render === 'function') {
    const Component = render;
    return /*#__PURE__*/_jsx(Component, {});
  } else {
    return null;
  }
};
//# sourceMappingURL=RenderPropComponent.js.map