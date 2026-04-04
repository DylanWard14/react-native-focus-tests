"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KeyboardFocusGroup = void 0;
var _react = _interopRequireDefault(require("react"));
var _nativeSpec = require("../../nativeSpec");
var _GroupIdentifierContext = require("../../context/GroupIdentifierContext");
var _useOnFocusChange = require("../../utils/useOnFocusChange");
var _useFocusStyle = require("../../utils/useFocusStyle");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const KeyboardFocusGroup = exports.KeyboardFocusGroup = /*#__PURE__*/_react.default.memo(props => {
  const {
    groupIdentifier
  } = props;
  const {
    containerFocusedStyle: focusStyle,
    onFocusChangeHandler
  } = (0, _useFocusStyle.useFocusStyle)({
    onFocusChange: props.onFocusChange,
    containerFocusStyle: props.focusStyle
  });
  const onGroupFocusChangeHandler = (0, _useOnFocusChange.useOnFocusChange)({
    ...props,
    onFocusChange: onFocusChangeHandler
  });
  if (!groupIdentifier) return /*#__PURE__*/(0, _jsxRuntime.jsx)(_nativeSpec.KeyboardFocusGroupNative, {
    ...props,
    style: [props.style, focusStyle],
    onGroupFocusChange: onGroupFocusChangeHandler
  });
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_GroupIdentifierContext.GroupIdentifierContext.Provider, {
    value: groupIdentifier,
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_nativeSpec.KeyboardFocusGroupNative, {
      ...props,
      style: [props.style, focusStyle],
      onGroupFocusChange: onGroupFocusChangeHandler
    })
  });
});
//# sourceMappingURL=KeyboardFocusGroup.ios.js.map