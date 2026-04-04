"use strict";

import React, { useMemo } from 'react';
import { View, TextInput, Platform, StyleSheet } from 'react-native';
import { TextInputFocusWrapperNative } from '../../nativeSpec';
import { useFocusStyle } from '../../utils/useFocusStyle';
import { focusEventMapper } from '../../utils/focusEventMapper';
import { RenderPropComponent } from '../RenderPropComponent/RenderPropComponent';
import { useGroupIdentifierContext } from '../../context/GroupIdentifierContext';
import { blurMap, focusMap } from './KeyboardExtendedInput.consts';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const isIOS = Platform.OS === 'ios';
export const KeyboardExtendedInput = /*#__PURE__*/React.forwardRef(({
  focusType = 'default',
  blurType = 'default',
  containerStyle,
  onFocusChange,
  focusStyle,
  style,
  haloEffect = true,
  canBeFocusable = true,
  focusable = true,
  containerFocusStyle,
  tintColor,
  tintType = 'default',
  FocusHoverComponent,
  onSubmitEditing,
  submitBehavior,
  groupIdentifier,
  rejectResponderTermination,
  selectionHandleColor,
  cursorColor,
  maxFontSizeMultiplier,
  ...props
}, ref) => {
  const {
    focused,
    containerFocusedStyle,
    componentFocusedStyle,
    onFocusChangeHandler,
    hoverColor
  } = useFocusStyle({
    onFocusChange,
    tintColor,
    focusStyle,
    containerFocusStyle,
    tintType
  });
  const contextIdentifier = useGroupIdentifierContext();
  const withHaloEffect = tintType === 'default' && haloEffect;
  const nativeFocusHandler = useMemo(() => focusEventMapper(onFocusChangeHandler), [onFocusChangeHandler]);
  const HoverComonent = useMemo(() => {
    if (FocusHoverComponent) return FocusHoverComponent;
    if (tintType === 'hover') return /*#__PURE__*/_jsx(View, {
      style: [hoverColor, styles.absolute, styles.opacity]
    });
    return undefined;
  }, [FocusHoverComponent, hoverColor, tintType]);
  const blurOnSubmit = submitBehavior ? submitBehavior === 'blurAndSubmit' : props.blurOnSubmit ?? true;
  return /*#__PURE__*/_jsxs(TextInputFocusWrapperNative, {
    onFocusChange: nativeFocusHandler //ToDo update type
    ,
    focusType: focusMap[focusType],
    blurType: blurMap[blurType],
    style: [containerStyle, containerFocusedStyle],
    haloEffect: withHaloEffect,
    multiline: props.multiline,
    blurOnSubmit: blurOnSubmit,
    onMultiplyTextSubmit: onSubmitEditing,
    canBeFocused: canBeFocusable && focusable,
    tintColor: isIOS ? tintColor : undefined,
    groupIdentifier: groupIdentifier ?? contextIdentifier,
    children: [/*#__PURE__*/_jsx(TextInput, {
      ref: ref,
      editable: canBeFocusable && focusable,
      style: [style, componentFocusedStyle],
      onSubmitEditing: onSubmitEditing,
      submitBehavior: submitBehavior,
      rejectResponderTermination: rejectResponderTermination ?? undefined,
      selectionHandleColor: selectionHandleColor ?? undefined,
      cursorColor: cursorColor ?? undefined,
      maxFontSizeMultiplier: maxFontSizeMultiplier ?? undefined,
      ...props
    }), focused && HoverComonent && /*#__PURE__*/_jsx(RenderPropComponent, {
      render: HoverComonent
    })]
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
//# sourceMappingURL=KeyboardExtendedInput.js.map