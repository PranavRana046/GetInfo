import { FileItem } from "@/types/FileItem";
import React from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  visible: boolean;
  file: FileItem
  onClose: () => void;
};

export default function FilePropertiesModal({
  visible,
  file,
  onClose,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>
            File Properties
          </Text>

          <View style={styles.row}>
            <Text style={styles.label}>📄 Name</Text>
            <Text style={styles.value}>{file.name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>📁 Type</Text>
            <Text style={styles.value}>{file.type}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>📝 Description</Text>
            <Text style={styles.value}>
              {file.description || "No description"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>📅 Created</Text>
            <Text style={styles.value}>
              {file.createdAt || "Unknown"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>📂 URI</Text>
            <Text
              style={styles.value}
              numberOfLines={2}
            >
              {file.uri || "Unavailable"}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>
              Close
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "92%",
    backgroundColor: "#222",
    borderRadius: 18,
    padding: 22,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  row: {
    marginBottom: 18,
  },

  label: {
    color: "#00C853",
    fontWeight: "bold",
    fontSize: 15,
  },

  value: {
    color: "#fff",
    marginTop: 4,
    fontSize: 15,
  },

  button: {
    backgroundColor: "#00C853",
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 17,
  },
});