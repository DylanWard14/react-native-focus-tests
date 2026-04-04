"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FocusFrame = void 0;
var _react = _interopRequireDefault(require("react"));
var _FocusFrameProviderContext = require("../../../context/FocusFrameProviderContext");
var _KeyboardFocusLockBase = require("../KeyboardFocusLockBase/KeyboardFocusLockBase");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const FocusFrame = exports.FocusFrame = /*#__PURE__*/_react.default.memo(({
  lockDisabled = false,
  ...props
}) => {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_FocusFrameProviderContext.FrameProvider, {
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_KeyboardFocusLockBase.KeyboardFocusLockBase, {
      ...props,
      componentType: 1,
      lockDisabled: lockDisabled
    })
  });
});
//# sourceMappingURL=FocusFrame.android.js.map