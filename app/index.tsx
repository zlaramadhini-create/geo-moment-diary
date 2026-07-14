import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Colors from "../constants/colors";
import Radius from "../constants/radius";
import Spacing from "../constants/spacing";

import MomentCard from "../components/common/MomentCard";
import SectionTitle from "../components/common/SectionTitle";

import { initializeDatabase } from "../database/database";
import { getAllMoments } from "../database/queries";

import { Moment } from "../types/moment";

const categories = [
  "All",
  "Personal",
  "Place",
  "Activity",
  "Other",
] as const;

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] =
        useState<(typeof categories)[number]>("All");

  const [moments, setMoments] = useState<Moment[]>([]);

  const filteredMoments =
  selectedCategory === "All"
    ? moments
    : moments.filter(
        (moment) =>
          moment.category === selectedCategory
      );

    useFocusEffect(
    useCallback(() => {
      async function loadMoments() {
        await initializeDatabase();

        const data = await getAllMoments();

        setMoments(data);
      }

      loadMoments();
    }, [])
  );

  const latestMemory =
  filteredMoments.length > 0
    ? filteredMoments[0]
    : null;

  const recentMemories =
  filteredMoments.length > 1
    ? filteredMoments.slice(1)
    : [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            Geo Moment Diary
          </Text>

          <Text style={styles.subtitle}>
            Capture and organize your memories by
            location.
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Categories" />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                activeOpacity={0.8}
                onPress={() =>
                  setSelectedCategory(category)
                }
                style={[
                  styles.categoryChip,
                  selectedCategory === category &&
                    styles.categoryChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Latest Memory" />

          {latestMemory ? (
            <MomentCard
              moment={latestMemory}
              onPress={() =>
                router.push(`/detail/${latestMemory.id}` as any)
              }
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons
                name="images-outline"
                size={48}
                color={Colors.secondary}
              />

              <Text style={styles.emptyTitle}>
                No memories yet
              </Text>

              <Text style={styles.emptySubtitle}>
                Tap the + button to create your first
                memory.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <SectionTitle title="Recent Memories" />

          {recentMemories.length > 0 ? (
            recentMemories.map((moment) => (
              <MomentCard
                key={moment.id}
                moment={moment}
                onPress={() =>
                  router.push(`/detail/${moment.id}` as any)
                }
              />
            ))
          ) : (
            <Text style={styles.noRecentText}>
              No recent memories available.
            </Text>
          )}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.fab}
        onPress={() => router.push("/add")}
      >
        <Ionicons
          name="add"
          size={30}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={1}
        >
          <Ionicons
            name="home"
            size={24}
            color={Colors.primary}
          />

          <Text style={styles.navActive}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => router.push("/map")}
        >
          <Ionicons
            name="map-outline"
            size={24}
            color={Colors.textSecondary}
          />

          <Text style={styles.navText}>
            Map
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingBottom: 120,
  },

  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.text,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
  },

  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },

  categoryChip: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 12,
  },

  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  categoryText: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "600",
  },

  categoryTextActive: {
    color: "#FFFFFF",
  },

  emptyContainer: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingVertical: 48,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text,
  },

  emptySubtitle: {
    marginTop: 8,
    paddingHorizontal: 32,
    textAlign: "center",
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  noRecentText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },

fab: {
    position: "absolute",

    right: 24,

    bottom: 90,

    width: 64,

    height: 64,

    borderRadius: 32,

    backgroundColor: Colors.primary,

    justifyContent: "center",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.15,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  bottomBar: {
    position: "absolute",

    left: 0,

    right: 0,

    bottom: 0,

    height: 76,

    backgroundColor: Colors.card,

    borderTopWidth: 1,

    borderTopColor: Colors.border,

    flexDirection: "row",

    justifyContent: "space-evenly",

    alignItems: "center",
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },

  navActive: {
    marginTop: 4,

    color: Colors.primary,

    fontSize: 12,

    fontWeight: "700",
  },

  navText: {
    marginTop: 4,

    color: Colors.textSecondary,

    fontSize: 12,

    fontWeight: "600",
  },
});