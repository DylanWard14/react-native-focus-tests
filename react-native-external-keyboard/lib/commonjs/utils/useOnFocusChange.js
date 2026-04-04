"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useOnFocusChange = void 0;
var _react = require("react");
const useOnFocusChange = ({
  onFocusChange,
  onFocus,
  onBlur
}) => (0, _react.useCallback)(e => {
  onFocusChange?.(e.nativeEvent.isFocused, e?.nativeEvent?.target);
  if (e.nativeEvent.isFocused) {
    onFocus?.();
  } else {
    onBlur?.();
  }
}, [onBlur, onFocus, onFocusChange]);
exports.useOnFocusChange = useOnFocusChange;
//# sourceMappingURL=useOnFocusChange.js.map