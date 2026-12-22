import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type RenameFileModalProps = {
  visible: boolean;
  currentName: string;
  onCancel: () => void;
  onSave: (newName: string) => void;
};

export default function RenameFileModal({
  visible,
  currentName,
  onCancel,
  onSave,
}: RenameFileModalProps) {
  const [name, setName] = useState(currentName);

  useEffect(() => {
    setName(currentName);
  }, [currentName]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>
            Rename File
          </Text>

          <Text style={styles.label}>
            New File Name
          </Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter new name"
            placeholderTextColor="#777"
          />

          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {console.log("button"); console.log(name); onSave(name.trim())}}
            >
              <Text style={styles.saveText}>
                Save
              </Text>
            </TouchableOpacity>

          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "90%",
    backgroundColor: "#222",
    borderRadius: 18,
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  label: {
    color: "#bbb",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#333",
    color: "#fff",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 25,
  },

  cancelButton: {
    marginRight: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  cancelText: {
    color: "#aaa",
    fontSize: 16,
  },

  saveButton: {
    backgroundColor: "#00C853",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});