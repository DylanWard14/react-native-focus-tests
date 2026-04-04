"use strict";

import { useCallback, useMemo, useRef } from 'react';
export const ANDROID_SPACE_KEY_CODE = 62;
export const ANDROID_DPAD_CENTER_CODE = 23;
export const ANDROID_ENTER_CODE = 66;
export const ANDROID_TRIGGER_CODES = [ANDROID_SPACE_KEY_CODE, ANDROID_DPAD_CENTER_CODE, ANDROID_ENTER_CODE];
const useDebouncedCallback = (callback, delay) => {
  const timeoutRef = useRef(null);
  return useCallback((...args) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay]);
};
export const useKeyboardPress = ({
  onKeyUpPress,
  onKeyDownPress,
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  triggerCodes = ANDROID_TRIGGER_CODES
}) => {
  const isLongPressRef = useRef(false);
  const debouncedOnPress = useDebouncedCallback(event => {
    if (isLongPressRef.current) {
      onLongPress?.();
    } else {
      onPress?.(event);
    }
    isLongPressRef.current = false;
  }, 40);
  const onKeyUpPressHandler = useCallback(e => {
    const {
      nativeEvent: {
        keyCode,
        isLongPress
      }
    } = e;
    onPressOut?.(e);
    onKeyUpPress?.(e);
    if (triggerCodes.includes(keyCode)) {
      if (isLongPress) {
        isLongPressRef.current = true;
        debouncedOnPress();
      }
    }
  }, [onPressOut, onKeyUpPress, triggerCodes, debouncedOnPress]);
  const onKeyDownPressHandler = useMemo(() => {
    if (!onPressIn) return onKeyDownPress;
    return e => {
      onKeyDownPress?.(e);
      if (triggerCodes.includes(e.nativeEvent.keyCode)) {
        onPressIn?.(e);
      }
    };
  }, [onKeyDownPress, onPressIn, triggerCodes]);
  const onPressHandler = useCallback(event => {
    debouncedOnPress(event);
  }, [debouncedOnPress]);
  const hasHandler = onPressOut || onKeyUpPress || onLongPress || onPress;
  return {
    onKeyUpPressHandler: hasHandler ? onKeyUpPressHandler : undefined,
    onKeyDownPressHandler,
    onPressHandler: onPress ? onPressHandler : undefined
  };
};
//# sourceMappingURL=useKeyboardPress.android.js.map