import { loadFiles, saveFiles } from "@/storage/files";
import { clearDraftImage, getDraftImage } from "@/store/ImageDraftStore";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function ImageDetailsScreen() {
    const draftImage = getDraftImage();
    if (!draftImage) {
        router.back();
        return null;    
    }
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert(
        "Image Name Required",
        "Please enter a name for this image."
      );
      return;
    }

    const files = await loadFiles();

    files.unshift({
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      uri: draftImage?.uri!,
      type: "image",
      createdAt: new Date().toISOString(),
    });

    await saveFiles(files);
    clearDraftImage();
    router.replace("/images");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>
        Image Details
      </Text>

      <Image
        source={{ uri: draftImage?.uri }}
        style={styles.preview}
      />

      <Text style={styles.label}>
        Image Name
      </Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. PLC Wiring Diagram"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>
        Description (Optional)
      </Text>

      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Add some notes..."
        placeholderTextColor="#777"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          Save Image
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  preview: {
    width: "100%",
    height: 250,
    borderRadius: 16,
    marginBottom: 25,
  },

  label: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 20,
  },

  description: {
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#00C853",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});