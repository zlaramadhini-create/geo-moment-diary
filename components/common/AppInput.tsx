import {
    StyleSheet,
    TextInput,
    TextStyle,
} from "react-native";

import Colors from "../../constants/colors";
import Radius from "../../constants/radius";
import Spacing from "../../constants/spacing";

interface AppInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  multiline?: boolean;
  style?: TextStyle;
}

export default function AppInput({
  value,
  onChangeText,
  placeholder,
  multiline = false,
  style,
}: AppInputProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.textSecondary}
      multiline={multiline}
      textAlignVertical={multiline ? "top" : "center"}
      style={[
        styles.input,
        multiline && styles.multiline,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: Colors.card,

    borderWidth: 1,
    borderColor: Colors.border,

    borderRadius: Radius.lg,

    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,

    fontSize: 16,
    color: Colors.text,
  },

  multiline: {
    minHeight: 140,
  },
});