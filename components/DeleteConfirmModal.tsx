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
  fileName: string;
  onCancel: () => void;
  onDelete: () => void;
};

export default function DeleteConfirmModal({
  visible,
  fileName,
  onCancel,
  onDelete,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>
            Delete File
          </Text>

          <Text style={styles.message}>
            Are you sure you want to delete
          </Text>

          <Text style={styles.filename}>
            "{fileName}"
          </Text>

          <Text style={styles.warning}>
            This action cannot be undone.
          </Text>

          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.cancel}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.delete}
              onPress={onDelete}
            >
              <Text style={styles.deleteText}>
                Delete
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
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "90%",
    backgroundColor: "#222",
    borderRadius: 18,
    padding: 22,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  message: {
    color: "#bbb",
    marginTop: 15,
    fontSize: 16,
  },

  filename: {
    color: "#00C853",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },

  warning: {
    color: "#FF5252",
    marginTop: 15,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 25,
  },

  cancel: {
    marginRight: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  delete: {
    backgroundColor: "#E53935",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  cancelText: {
    color: "#aaa",
    fontSize: 16,
  },

  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});