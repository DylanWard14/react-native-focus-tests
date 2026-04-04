"use strict";

import React, { useMemo } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BaseKeyboardView } from '../BaseKeyboardView/BaseKeyboardView';
import { RenderPropComponent } from '../RenderPropComponent/RenderPropComponent';
import { useFocusStyle } from '../../utils/useFocusStyle';
import { useKeyboardPress } from '../../utils/useKeyboardPress/useKeyboardPress';
import { IsViewFocusedContext } from '../../context/IsViewFocusedContext';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const KeyboardFocusView = /*#__PURE__*/React.forwardRef(({
  tintType = 'default',
  autoFocus,
  focusStyle,
  style,
  onFocusChange,
  onPress,
  onLongPress,
  onKeyUpPress,
  onKeyDownPress,
  group = false,
  haloEffect = true,
  canBeFocused = true,
  focusable = true,
  withView = true,
  //ToDo RNCEKV-9 update and rename Discussion #63
  tintColor,
  onFocus,
  onBlur,
  FocusHoverComponent,
  children,
  accessible,
  triggerCodes,
  ...props
}, ref) => {
  const {
    focused,
    containerFocusedStyle,
    onFocusChangeHandler,
    hoverColor
  } = useFocusStyle({
    onFocusChange,
    tintColor,
    containerFocusStyle: focusStyle,
    tintType
  });
  const withHaloEffect = tintType === 'default' && haloEffect;
  const {
    onKeyUpPressHandler,
    onKeyDownPressHandler
  } = useKeyboardPress({
    onKeyUpPress,
    onKeyDownPress,
    onPress,
    onLongPress,
    triggerCodes
  });
  const HoverComonent = useMemo(() => {
    if (FocusHoverComponent) return FocusHoverComponent;
    if (tintType === 'hover') return /*#__PURE__*/_jsx(View, {
      style: [hoverColor, styles.absolute, styles.opacity]
    });
    return undefined;
  }, [FocusHoverComponent, hoverColor, tintType]);
  const a11y = useMemo(() => {
    return Platform.OS === 'android' && withView && accessible !== false || accessible;
  }, [accessible, withView]);
  return /*#__PURE__*/_jsx(IsViewFocusedContext.Provider, {
    value: focused,
    children: /*#__PURE__*/_jsxs(BaseKeyboardView, {
      style: [style, containerFocusedStyle],
      ref: ref,
      onKeyUpPress: onKeyUpPressHandler,
      onKeyDownPress: onKeyDownPressHandler,
      onFocus: onFocus,
      onBlur: onBlur,
      onFocusChange: onFocusChangeHandler,
      onContextMenuPress: onLongPress,
      haloEffect: withHaloEffect,
      autoFocus: autoFocus,
      canBeFocused: canBeFocused,
      focusable: focusable,
      tintColor: tintColor,
      group: group,
      accessible: a11y,
      enableContextMenu: Boolean(onLongPress),
      ...props,
      children: [children, focused && HoverComonent && /*#__PURE__*/_jsx(RenderPropComponent, {
        render: HoverComonent
      })]
    })
  });
});
const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  opacity: {
    opacity: 0.3
  }
});
//# sourceMappingURL=KeyboardFocusView.js.map