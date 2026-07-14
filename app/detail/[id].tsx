import { Ionicons } from "@expo/vector-icons";
import {
  router,
  useLocalSearchParams,
} from "expo-router";
import { useEffect, useState } from "react";

import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Colors from "../../constants/colors";
import Radius from "../../constants/radius";
import Spacing from "../../constants/spacing";

import AppButton from "../../components/common/AppButton";
import AppCard from "../../components/common/AppCard";
import SectionTitle from "../../components/common/SectionTitle";
import { Moment } from "../../types/moment";

import MapView, {
  Marker,
} from "react-native-maps";
import {
  deleteMoment,
  getMomentById,
} from "../../database/queries";

export default function DetailMomentScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const [moment, setMoment] = useState<Moment | null>(null);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    async function loadMoment() {
        const data = await getMomentById(Number(id));
        setMoment(data);
        setLoading(false);
    }

    loadMoment();
   }, [id]);


  async function handleDelete() {
  if (!moment) {
    return;
  }

  Alert.alert(
    "Delete Moment",
    "Are you sure you want to delete this moment?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteMoment(moment.id);

          router.back();
        },
      },
    ]
  );
}
   if (loading) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Loading...
        </Text>
      </View>
    </SafeAreaView>
  );
}

if (!moment) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Memory not found
        </Text>

        <AppButton
          title="Back"
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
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
            Memory Detail
          </Text>
        </View>

        <Text style={styles.subtitle}>
          View your saved memory information.
        </Text>

                <View style={styles.section}>
          <AppCard>
            <Text style={styles.memoryTitle}>
              {moment.title}
            </Text>

            <Text style={styles.categoryBadge}>
              {moment.category}
            </Text>

            <Text style={styles.story}>
              {moment.story}
            </Text>

              {moment.imageUri !== "" && (
                <>
                  <View style={{ height: Spacing.lg }} />

                  <Image
                    source={{ uri: moment.imageUri }}
                    style={styles.photo}
                  />
                </>
              )}
          </AppCard>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Location" />

          <AppCard>
            <Text style={styles.label}>
              Address
            </Text>

            <Text style={styles.value}>
              {moment.address}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.label}>
              Coordinates
            </Text>

            <Text style={styles.value}>
              {moment.latitude.toFixed(6)},{" "}
              {moment.longitude.toFixed(6)}
            </Text>
          </AppCard>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Map" />

          <AppCard>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: moment.latitude,
                longitude: moment.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{
                  latitude: moment.latitude,
                  longitude: moment.longitude,
                }}
                title={moment.title}
                description={moment.address}
              />
            </MapView>
          </AppCard>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Created At" />

          <AppCard>
            <Text style={styles.value}>
              {new Date(moment.createdAt).toLocaleDateString(
                "en-GB",
                {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }
              )}
            </Text>

            <Text
              style={[
                styles.value,
                {
                  marginTop: 6,
                  color: Colors.textSecondary,
                  fontSize: 14,
                },
              ]}
            >
              {new Date(moment.createdAt).toLocaleTimeString(
                "en-GB",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )}
            </Text>
          </AppCard>
        </View>

        <View style={styles.buttonGroup}>
          <AppButton
            title="Edit Moment"
            onPress={() =>
              router.push(`/edit/${moment.id}` as any)
            }
          />

          <View style={styles.buttonSpacing} />

          <AppButton
            title="Delete Moment"
            onPress={handleDelete}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    padding: Spacing.lg,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.lg,
    textAlign: "center",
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
    marginBottom: Spacing.xl,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
  },

  section: {
    marginBottom: Spacing.xl,
  },

  memoryTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
  },

  categoryBadge: {
    alignSelf: "flex-start",

    marginTop: 14,

    paddingHorizontal: 14,

    paddingVertical: 6,

    borderRadius: Radius.md,

    backgroundColor: Colors.secondary,

    color: Colors.primary,

    fontWeight: "700",
  },

  story: {
    marginTop: 18,

    fontSize: 15,

    lineHeight: 24,

    color: Colors.text,
  },

  label: {
    fontSize: 13,

    fontWeight: "700",

    color: Colors.textSecondary,
  },

  value: {
    marginTop: 6,

    fontSize: 16,

    color: Colors.text,
  },
  divider: {
    height: 1,

    backgroundColor: Colors.border,

    marginVertical: Spacing.lg,
  },

  photo: {
    width: "100%",
    height: 220,
    borderRadius: Radius.lg,
    resizeMode: "cover",
  },

  map: {
    width: "100%",
    height: 250,
    borderRadius: Radius.lg,
  },

  buttonGroup: {
    marginTop: Spacing.md,

    marginBottom: Spacing.xl,
  },

  buttonSpacing: {
    height: Spacing.md,
  },
  
});