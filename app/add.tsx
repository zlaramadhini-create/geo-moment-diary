import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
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

import AppButton from "../components/common/AppButton";
import AppCard from "../components/common/AppCard";
import AppInput from "../components/common/AppInput";
import SectionTitle from "../components/common/SectionTitle";

import { createMoment } from "../database/queries";
import { MomentCategory } from "../types/moment";

const categories: MomentCategory[] = [
  "Personal",
  "Place",
  "Activity",
  "Other",
];


export default function AddMomentScreen() {
    const [title, setTitle] = useState("");
    const [story, setStory] = useState("");
    const [category, setCategory] =
        useState<MomentCategory>("Personal");

    const [imageUri, setImageUri] = useState("");

    const [latitude, setLatitude] = useState(0);

    const [longitude, setLongitude] = useState(0);

    const [address, setAddress] = useState("");

    const [saving, setSaving] = useState(false);

async function openCamera() {
  const result =
    await ImagePicker.launchCameraAsync({
      mediaTypes:
        ImagePicker.MediaTypeOptions.Images,

      allowsEditing: true,

      quality: 0.8,
    });

  if (!result.canceled) {
    setImageUri(result.assets[0].uri);
  }
}

async function loadLocation() {
  const permission =
    await Location.requestForegroundPermissionsAsync();

  if (permission.status !== "granted") {
    return;
  }

  const current =
    await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

  setLatitude(current.coords.latitude);

  setLongitude(current.coords.longitude);

  const result =
    await Location.reverseGeocodeAsync({
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
    });

  if (result.length > 0) {
    const place = result[0];

    setAddress(
      [
        place.street,
        place.city,
        place.region,
      ]
        .filter(Boolean)
        .join(", ")
    );
  }
}
useEffect(() => {
  loadLocation();
}, []);


async function handleSave() {
  if (!title.trim() || !story.trim()) {
    return;
  }

  setSaving(true);

  try {
    await createMoment({
      title: title.trim(),
      story: story.trim(),
      category,
      imageUri,
      latitude,
      longitude,
      address,
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setStory("");
    setCategory("Personal");
    router.back();
  } finally {
    setSaving(false);
  }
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
            Add Moment
          </Text>
        </View>

        <Text style={styles.subtitle}>
          Save a memory with its photo and
          location.
        </Text>

        <View style={styles.section}>
          <SectionTitle title="Title" />

          <AppInput
            value={title}
            onChangeText={setTitle}
            placeholder="Enter moment title"
          />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Story" />

          <AppInput
            value={story}
            onChangeText={setStory}
            placeholder="Write your story..."
            multiline
          />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Category" />

          <View style={styles.categoryContainer}>
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                activeOpacity={0.8}
                onPress={() => setCategory(item)}
                style={[
                  styles.categoryChip,
                  category === item &&
                    styles.categoryChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item &&
                      styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
        <SectionTitle title="Photo" />

        {imageUri === "" && (
          <AppCard>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionButton}
              onPress={openCamera}
            >
              <Ionicons
                name="camera-outline"
                size={24}
                color={Colors.primary}
              />

              <Text style={styles.actionText}>
                Take Photo
              </Text>
            </TouchableOpacity>
          </AppCard>
        )}

        {imageUri !== "" && (
          <AppCard style={{ marginTop: Spacing.md }}>
            <Image
              source={{ uri: imageUri }}
              style={styles.photoPreview}
            />

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionButton}
              onPress={openCamera}
            >
              <Ionicons
                name="camera-outline"
                size={22}
                color={Colors.primary}
              />

              <Text style={styles.actionText}>
                Retake Photo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.deletePhotoButton}
              onPress={() => setImageUri("")}
            >
              <Ionicons
                name="trash-outline"
                size={22}
                color="#E53935"
              />

              <Text style={styles.deletePhotoText}>
                Remove Photo
              </Text>
            </TouchableOpacity>
          </AppCard>
        )}
      </View>

        <View style={styles.section}>
        <SectionTitle title="Location" />

          <AppCard>
            <View style={styles.locationContainer}>
              <Ionicons
                name="location"
                size={22}
                color={Colors.primary}
              />

              <Text style={styles.locationLabel}>
                Current Location
              </Text>

              <Text style={styles.locationText}>
                Latitude :
                {" "}
                {latitude.toFixed(6)}
              </Text>

              <Text style={styles.locationText}>
                Longitude :
                {" "}
                {longitude.toFixed(6)}
              </Text>

              <Text style={styles.locationAddress}>
                {address || "Detecting location..."}
              </Text>
            </View>
          </AppCard>
        </View>

        <View style={styles.section}>
            <AppButton
                title="Save Moment"
                loading={saving}
                disabled={
                    !title.trim() ||
                    !story.trim()
                }
                onPress={handleSave}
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
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },

  section: {
    marginBottom: Spacing.xl,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  categoryChip: {
    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: Radius.lg,

    paddingHorizontal: 18,

    paddingVertical: 10,
  },

  categoryChipActive: {
    backgroundColor: Colors.primary,

    borderColor: Colors.primary,
  },

  categoryText: {
    color: Colors.text,

    fontWeight: "600",

    fontSize: 14,
  },

  categoryTextActive: {
    color: "#FFFFFF",
  },

  actionButton: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    paddingVertical: 18,
  },

  actionText: {
    marginLeft: 10,

    color: Colors.primary,

    fontWeight: "700",

    fontSize: 16,
  },

photoPreview: {
  width: "100%",

  height: 220,

  borderRadius: Radius.lg,

  resizeMode: "cover",
},

deletePhotoButton: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 16,
},

deletePhotoText: {
  marginLeft: 10,
  color: "#E53935",
  fontWeight: "700",
  fontSize: 16,
},

locationContainer: {
  alignItems: "center",
},

locationLabel: {
  marginTop: 10,

  fontSize: 16,

  fontWeight: "700",

  color: Colors.text,
},

locationText: {
  marginTop: 8,

  fontSize: 15,

  color: Colors.textSecondary,
},

locationAddress: {
  marginTop: 14,

  textAlign: "center",

  fontSize: 14,

  lineHeight: 22,

  color: Colors.text,
},

});