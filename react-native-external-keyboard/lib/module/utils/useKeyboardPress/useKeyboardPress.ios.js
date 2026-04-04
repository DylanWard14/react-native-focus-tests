"use strict";

import { useMemo } from 'react';
const IOS_SPACE_KEY = 44;
const IOS_RETURN_OR_ENTER = 40;
const IOS_TRIGGER_CODES = [IOS_SPACE_KEY, IOS_RETURN_OR_ENTER];
export const useKeyboardPress = ({
  onKeyUpPress,
  onKeyDownPress,
  onPress,
  onPressIn,
  onPressOut,
  onLongPress,
  triggerCodes = IOS_TRIGGER_CODES
}) => {
  const onKeyUpPressHandler = useMemo(() => {
    return e => {
      onKeyUpPress?.(e);
      if (triggerCodes.includes(e.nativeEvent.keyCode)) {
        onPressOut?.(e);
        if (e.nativeEvent.isLongPress) {
          onLongPress?.({});
        } else {
          onPress?.({});
        }
      }
    };
  }, [onKeyUpPress, onLongPress, onPress, onPressOut, triggerCodes]);
  const onKeyDownPressHandler = useMemo(() => {
    if (!onPressIn) return onKeyDownPress;
    return e => {
      onKeyDownPress?.(e);
      if (triggerCodes.includes(e.nativeEvent.keyCode)) {
        onPressIn?.(e);
      }
    };
  }, [onKeyDownPress, onPressIn, triggerCodes]);
  return {
    onKeyUpPressHandler,
    onKeyDownPressHandler,
    onPressHandler: onPress
  };
};
//# sourceMappingURL=useKeyboardPress.ios.js.map