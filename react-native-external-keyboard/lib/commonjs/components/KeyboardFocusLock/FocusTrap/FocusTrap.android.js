"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FocusTrap = void 0;
var _react = _interopRequireDefault(require("react"));
var _FocusTrapMountWrapper = require("./FocusTrapMountWrapper");
var _KeyboardFocusLockBase = require("../KeyboardFocusLockBase/KeyboardFocusLockBase");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const FocusTrap = exports.FocusTrap = /*#__PURE__*/_react.default.memo(({
  lockDisabled = false,
  ...props
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_FocusTrapMountWrapper.FocusTrapMountWrapper, {
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KeyboardFocusLockBase.KeyboardFocusLockBase, {
    ...props,
    componentType: 0,
    lockDisabled: lockDisabled
  })
}));
//# sourceMappingURL=FocusTrap.android.js.map