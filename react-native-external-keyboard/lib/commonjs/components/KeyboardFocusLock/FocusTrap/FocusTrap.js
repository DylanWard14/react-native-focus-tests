"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FocusTrap = void 0;
var _reactNative = require("react-native");
var _FocusTrapMountWrapper = require("./FocusTrapMountWrapper");
var _jsxRuntime = require("react/jsx-runtime");
const FocusTrap = props => /*#__PURE__*/(0, _jsxRuntime.jsx)(_FocusTrapMountWrapper.FocusTrapMountWrapper, {
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    collapsable: false,
    accessibilityViewIsModal: true,
    ...props
  })
});
exports.FocusTrap = FocusTrap;
//# sourceMappingURL=FocusTrap.js.map