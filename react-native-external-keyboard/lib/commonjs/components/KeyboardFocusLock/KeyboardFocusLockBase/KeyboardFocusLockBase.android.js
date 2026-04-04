"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KeyboardFocusLockBase = void 0;
var _react = _interopRequireDefault(require("react"));
var _ExternalKeyboardLockViewNativeComponent = _interopRequireDefault(require("../../../nativeSpec/ExternalKeyboardLockViewNativeComponent"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const KeyboardFocusLockBase = exports.KeyboardFocusLockBase = /*#__PURE__*/_react.default.memo(({
  lockDisabled = false,
  componentType = 0,
  ...props
}) => {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_ExternalKeyboardLockViewNativeComponent.default, {
    ...props,
    componentType: componentType,
    lockDisabled: lockDisabled
  });
});
//# sourceMappingURL=KeyboardFocusLockBase.android.js.map