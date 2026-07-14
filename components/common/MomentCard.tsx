import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import Colors from "../../constants/colors";
import Radius from "../../constants/radius";
import Spacing from "../../constants/spacing";
import { Moment } from "../../types/moment";

interface MomentCardProps {
  moment: Moment;
  onPress?: () => void;
}

export default function MomentCard({
  moment,
  onPress,
}: MomentCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={{ uri: moment.imageUri }}
        style={styles.image}
      />

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {moment.category}
          </Text>
        </View>

        <Text
          numberOfLines={1}
          style={styles.title}
        >
          {moment.title}
        </Text>

        <Text
          numberOfLines={1}
          style={styles.address}
        >
          {moment.address}
        </Text>

        <Text style={styles.date}>
          {moment.createdAt}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,

    borderRadius: Radius.lg,

    overflow: "hidden",

    borderWidth: 1,
    borderColor: Colors.border,

    marginBottom: Spacing.lg,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 2,
  },

  pressed: {
    opacity: 0.9,
  },

  image: {
    width: "100%",
    height: 180,
  },

  content: {
    padding: Spacing.lg,
  },

  badge: {
    alignSelf: "flex-start",

    backgroundColor: Colors.secondary,

    borderRadius: Radius.md,

    paddingHorizontal: 12,
    paddingVertical: 6,

    marginBottom: Spacing.md,
  },

  badgeText: {
    color: Colors.primary,

    fontSize: 12,

    fontWeight: "700",
  },

  title: {
    color: Colors.text,

    fontSize: 20,

    fontWeight: "700",
  },

  address: {
    color: Colors.textSecondary,

    marginTop: 6,

    fontSize: 14,
  },

  date: {
    color: Colors.textSecondary,

    marginTop: 10,

    fontSize: 13,
  },
});