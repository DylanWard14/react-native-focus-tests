import React from 'react';
import { View, type ViewProps } from 'react-native';
import type { KeyboardFocus } from '../types/BaseKeyboardView';
import type { WithKeyboardFocus, WithKeyboardFocusComponent } from '../types/WithKeyboardFocus';
export declare const withKeyboardFocus: <ComponentProps extends object, ViewStyleType, ViewType = View>(Component: WithKeyboardFocusComponent<ComponentProps>) => React.NamedExoticComponent<React.PropsWithoutRef<WithKeyboardFocus<ComponentProps, ViewStyleType, ViewType>> & React.RefAttributes<((props: Omit<ViewProps, keyof {
    ref?: React.Ref<React.ComponentRef<typeof import("react-native").unstable_NativeView>>;
}> & {
    ref?: React.Ref<React.ComponentRef<typeof import("react-native").unstable_NativeView>>;
}) => React.ReactNode) | KeyboardFocus>>;
//# sourceMappingURL=withKeyboardFocus.d.ts.map