import { ReactNode } from "react";
import {
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";

import Colors from "../../constants/colors";
import Radius from "../../constants/radius";
import Spacing from "../../constants/spacing";

interface AppCardProps {
  children: ReactNode;
  style?: ViewStyle;
}

export default function AppCard({
  children,
  style,
}: AppCardProps) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,

    borderRadius: Radius.lg,

    padding: Spacing.lg,

    borderWidth: 1,
    borderColor: Colors.border,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 2,
  },
});