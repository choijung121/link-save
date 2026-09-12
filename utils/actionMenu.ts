import { ActionSheetIOS, Alert, Platform } from 'react-native';

type Action = { label: string; destructive?: boolean; onPress: () => void };

/** Native menus for the current one- or two-action management flows. */
export function showActionMenu(
  title: string,
  actions: readonly [Action] | readonly [Action, Action]
) {
  if (Platform.OS === 'ios') {
    const destructiveIndex = actions.findIndex((action) => action.destructive);
    ActionSheetIOS.showActionSheetWithOptions(
      {
        title,
        options: ['Cancel', ...actions.map((action) => action.label)],
        cancelButtonIndex: 0,
        destructiveButtonIndex: destructiveIndex < 0 ? undefined : destructiveIndex + 1,
      },
      (index) => {
        if (index > 0) actions[index - 1]?.onPress();
      }
    );
  } else {
    Alert.alert(title, undefined, [
      ...actions.map((action) => ({
        text: action.label,
        style: action.destructive ? ('destructive' as const) : ('default' as const),
        onPress: action.onPress,
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  }
}
