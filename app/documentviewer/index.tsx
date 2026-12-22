import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import FilePropertiesModal from "@/components/FilePropertiesModal";
import FileViewerHeader from "@/components/FileViewerHeader";
import RenameFileModal from "@/components/RenameFileModal";
import { openLocalFile } from "@/services/FileOpenService";
import { renameFile } from "@/services/StorageService";
import { loadFiles } from "@/storage/files";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function DocumentViewer() {
  const { id, uri, name } = useLocalSearchParams<{
    id: string;
    uri: string;
    name: string;
  }>();
  console.log(useLocalSearchParams());
  const [renameVisible, setRenameVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [propertiesVisible, setPropertiesVisible] = useState(false);
  const openDocument = async () => {
  if (!uri) {
    Alert.alert("Error", "Document file not found.");
    return;
  }

  const opened = await openLocalFile(
    uri as string,
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    name as string
  );

  if (!opened) {
    Alert.alert(
      "Cannot Open Document",
      "No compatible document viewer is installed on this device."
    );
  }
};
  const shareDocument = async () => {
    if (!uri) return;

    const available = await Sharing.isAvailableAsync();

    if (!available) {
      Alert.alert("Sharing is not available on this device.");
      return;
    }

    await Sharing.shareAsync(uri as string);
  };

  const deleteDocument = async () => {
    Alert.alert(
      "Delete Document",
      "Are you sure you want to delete this document?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const data = await AsyncStorage.getItem("GETINFO_FILES");

            if (!data) return;

            const files = JSON.parse(data);

            const updatedFiles = files.filter(
              (item: any) => item.uri !== uri
            );

            await AsyncStorage.setItem(
              "GETINFO_FILES",
              JSON.stringify(updatedFiles)
            );

            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FileViewerHeader
  fileName={name ?? ""}
  onBack={() => router.back()}
  onRename={() => setRenameVisible(true)}
  onShare={shareDocument}
  onDelete={() => setDeleteVisible(true)}
  onDetails={() => setPropertiesVisible(true)}
/>

<Text style={styles.icon}>📄</Text>

<Text style={styles.name}>
  {name}
</Text>

<Text style={styles.subtitle}>
  Document
</Text>
<TouchableOpacity
  style={styles.openButton}
  onPress={openDocument}
>
  <Text style={styles.buttonText}>
    Open Document
  </Text>
</TouchableOpacity>

<RenameFileModal
  visible={renameVisible}
  currentName={name ?? ""}
  onCancel={() => setRenameVisible(false)}
  onSave={async (newName) => {
    if (!id) return;
console.log("id: ", id);
console.log("newname: ", newName);
    await renameFile(id as string, newName);
const files = await loadFiles();
    setRenameVisible(false);

    router.replace({
      pathname: "/documentviewer",
      params: {
        id,
        uri,
        name: newName,
      },
    });
  }}
/>

<DeleteConfirmModal
  visible={deleteVisible}
  fileName={name ?? ""}
  onCancel={() => setDeleteVisible(false)}
  onDelete={async () => {
    setDeleteVisible(false);
    await deleteDocument();
  }}
/>

<FilePropertiesModal
  visible={propertiesVisible}
  file={{
    id: id ?? "",
    name: name ?? "",
    uri: uri ?? "",
    type: "document",
    createdAt: "",
    description: "",
  }}
  onClose={() => setPropertiesVisible(false)}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  icon: {
    fontSize: 90,
    marginBottom: 20,
  },

  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#00C853",
    fontSize: 18,
    marginTop: 8,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 45,
  },

  shareButton: {
    backgroundColor: "#00C853",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginRight: 15,
  },

  deleteButton: {
    backgroundColor: "#D32F2F",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 8,
    fontSize: 16,
  },
  openButton: {
  backgroundColor: "#00C853",
  paddingHorizontal: 35,
  paddingVertical: 14,
  borderRadius: 12,
  marginTop: 30,
},

});