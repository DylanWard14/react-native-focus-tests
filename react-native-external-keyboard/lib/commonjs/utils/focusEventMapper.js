"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.focusEventMapper = void 0;
const focusEventMapper = fn => e => fn?.(e.nativeEvent.isFocused);
exports.focusEventMapper = focusEventMapper;
//# sourceMappingURL=focusEventMapper.js.map