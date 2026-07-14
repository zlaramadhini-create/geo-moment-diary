import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    ViewStyle,
} from "react-native";

import Colors from "../../constants/colors";
import Radius from "../../constants/radius";
import Spacing from "../../constants/spacing";

interface AppButtonProps {
  title: string;
  onPress: () => void;

  disabled?: boolean;

  loading?: boolean;

  style?: ViewStyle;
}

export default function AppButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
}: AppButtonProps) {
  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,

        (disabled || loading) &&
          styles.disabled,

        pressed &&
          !(disabled || loading) &&
          styles.pressed,

        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color="#FFFFFF"
        />
      ) : (
        <Text style={styles.text}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,

    paddingVertical: Spacing.lg,

    borderRadius: Radius.lg,

    alignItems: "center",

    justifyContent: "center",
  },

  disabled: {
    opacity: 0.55,
  },

  pressed: {
    opacity: 0.85,
  },

  text: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },
});