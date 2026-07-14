import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";

import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

import Colors from "../constants/colors";
import Spacing from "../constants/spacing";
import { getAllMoments } from "../database/queries";
import { Moment } from "../types/moment";

export default function MapScreen() {
  const [moments, setMoments] = useState<Moment[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function loadMoments() {
        const data = await getAllMoments();

        setMoments(data);
      }

      loadMoments();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={Colors.text}
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Memory Map
        </Text>
      </View>

      <Text style={styles.subtitle}>
        View saved memories on the map.
      </Text>

      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude:
              moments.length > 0
                ? moments[0].latitude
                : -6.200000,

            longitude:
              moments.length > 0
                ? moments[0].longitude
                : 106.816666,

            latitudeDelta: 0.03,
            longitudeDelta: 0.03,
          }}
        >
          {moments.map((moment) => (
            <Marker
              key={moment.id}
              coordinate={{
                latitude: moment.latitude,
                longitude: moment.longitude,
              }}
              title={moment.title}
              description={moment.address}
            />
          ))}
        </MapView>
        </View>

        <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Saved Memories
        </Text>

        <Text style={styles.infoText}>
          Total Memories : {moments.length}
        </Text>

        <Text style={styles.infoText}>
          All saved moments are displayed as markers on the map.
        </Text>
      </View>


      <View style={styles.bottomBar}>
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => router.back()}
      >
        <Ionicons
          name="home-outline"
          size={24}
          color={Colors.textSecondary}
        />

        <Text style={styles.navText}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={1}
      >
        <Ionicons
          name="map"
          size={24}
          color={Colors.primary}
        />

        <Text style={styles.navActive}>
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
    padding: Spacing.lg,
    paddingBottom: 90,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  backButton: {
    marginRight: Spacing.md,
    padding: 4,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.text,
  },

  subtitle: {
    marginTop: 8,
    marginBottom: Spacing.lg,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
  },

  mapContainer: {
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  map: {
    width: "100%",
    height: 360,
  },

  infoCard: {
    marginTop: Spacing.lg,

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 20,

    padding: Spacing.lg,
  },

  infoTitle: {
    fontSize: 18,

    fontWeight: "700",

    color: Colors.text,

    marginBottom: 10,
  },

  infoText: {
    fontSize: 15,

    color: Colors.textSecondary,

    lineHeight: 22,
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