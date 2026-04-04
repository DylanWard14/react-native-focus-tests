import React, { useCallback, useMemo, useRef } from 'react';
import { View, TextInput, Platform, StyleSheet } from 'react-native';

import { ExternalKeyboardViewNative, TextInputFocusWrapperNative } from '../../nativeSpec';
import { useFocusStyle } from '../../utils/useFocusStyle';
import { focusEventMapper } from '../../utils/focusEventMapper';
import { RenderPropComponent } from '../RenderPropComponent/RenderPropComponent';
import { useGroupIdentifierContext } from '../../context/GroupIdentifierContext';
import type { KeyboardInputProps } from './KeyboardExtendedInput.types';
import { blurMap, focusMap } from './KeyboardExtendedInput.consts';

const isIOS = Platform.OS === 'ios';

export const KeyboardExtendedInput = React.forwardRef<
  TextInput,
  KeyboardInputProps
>(
  (
    {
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
      orderId,
      orderForward,
      orderBackward,
      ...props
    },
    ref
  ) => {
    const innerRef = useRef<TextInput>(null);

    const setRefs = useCallback(
      (instance: TextInput | null) => {
        (innerRef as React.RefObject<TextInput | null>).current = instance;
        if (typeof ref === 'function') {
          ref(instance);
        } else if (ref) {
          (ref as React.RefObject<TextInput | null>).current = instance;
        }
      },
      [ref]
    );

    const {
      focused,
      containerFocusedStyle,
      componentFocusedStyle,
      onFocusChangeHandler,
      hoverColor,
    } = useFocusStyle({
      onFocusChange,
      tintColor,
      focusStyle,
      containerFocusStyle,
      tintType,
    });

    const contextIdentifier = useGroupIdentifierContext();

    const withHaloEffect = tintType === 'default' && haloEffect;

    const nativeFocusHandler = useMemo(
      () => focusEventMapper(onFocusChangeHandler),
      [onFocusChangeHandler]
    );

    const HoverComonent = useMemo(() => {
      if (FocusHoverComponent) return FocusHoverComponent;
      if (tintType === 'hover')
        return <View style={[hoverColor, styles.absolute, styles.opacity]} />;

      return undefined;
    }, [FocusHoverComponent, hoverColor, tintType]);

    const blurOnSubmit = submitBehavior
      ? submitBehavior === 'blurAndSubmit'
      : props.blurOnSubmit ?? true;

    const hasOrderProps = orderId !== undefined || orderForward !== undefined || orderBackward !== undefined;

    const onOuterFocusChange = useCallback(
      (e: { nativeEvent: { isFocused: boolean } }) => {
        onFocusChangeHandler(e.nativeEvent.isFocused);
        if (e.nativeEvent.isFocused) {
          innerRef.current?.focus();
        }
      },
      [onFocusChangeHandler]
    );

    const input = (
      <TextInputFocusWrapperNative
        onFocusChange={nativeFocusHandler as unknown as undefined} //ToDo update type
        focusType={focusMap[focusType]}
        blurType={blurMap[blurType]}
        style={[containerStyle, containerFocusedStyle]}
        haloEffect={withHaloEffect}
        multiline={props.multiline}
        blurOnSubmit={blurOnSubmit}
        onMultiplyTextSubmit={onSubmitEditing}
        canBeFocused={canBeFocusable && focusable}
        tintColor={isIOS ? tintColor : undefined}
        groupIdentifier={groupIdentifier ?? contextIdentifier}
      >
        <TextInput
          ref={hasOrderProps ? setRefs : (ref as React.RefObject<any>)}
          editable={canBeFocusable && focusable}
          style={[style, componentFocusedStyle]}
          onSubmitEditing={onSubmitEditing}
          submitBehavior={submitBehavior}
          rejectResponderTermination={rejectResponderTermination ?? undefined}
          selectionHandleColor={selectionHandleColor ?? undefined}
          cursorColor={cursorColor ?? undefined}
          maxFontSizeMultiplier={maxFontSizeMultiplier ?? undefined}
          {...props}
        />
        {focused && HoverComonent && (
          <RenderPropComponent render={HoverComonent} />
        )}
      </TextInputFocusWrapperNative>
    );

    if (!hasOrderProps) {
      return input;
    }

    return (
      <ExternalKeyboardViewNative
        canBeFocused={true}
        haloEffect={false}
        orderId={orderId}
        orderForward={orderForward}
        orderBackward={orderBackward}
        onFocusChange={onOuterFocusChange as unknown as undefined}
        hasOnFocusChanged={true}
      >
        {input}
      </ExternalKeyboardViewNative>
    );
  }
);

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  opacity: {
    opacity: 0.3,
  },
});
