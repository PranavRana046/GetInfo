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
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PdfViewer() {
  const { id, name, uri } = useLocalSearchParams<{
    id: string,
    name: string;
    uri: string;
  }>();
  console.log(useLocalSearchParams())
  const [renameVisible, setRenameVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [propertiesVisible, setPropertiesVisible] = useState(false);
  const openPDF = async () => {
  if (!uri) {
    Alert.alert("Error", "PDF file not found.");
    return;
  }

  const opened = await openLocalFile(
    uri as string,
    "application/pdf"
  );

  if (!opened) {
    Alert.alert(
      "Cannot Open PDF",
      "No PDF viewer is available on this device."
    );
  }
};
  const sharePDF = async () => {
  if (!uri) return;

  const available = await Sharing.isAvailableAsync();

  if (!available) {
    Alert.alert("Sharing is not available on this device.");
    return;
  }

  await Sharing.shareAsync(uri as string);
  };
  const deletePDF = async () => {
  Alert.alert(
    "Delete PDF",
    "Are you sure you want to delete this PDF?",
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
      {/* <Text style={styles.title}>PDF Viewer</Text> */}
      <FileViewerHeader
      fileName={name??""}
      onBack={() => router.back()}
      onRename={() => setRenameVisible(true)}
      onShare={sharePDF}
      onDelete={() => setDeleteVisible(true)}
      onDetails={() => setPropertiesVisible(true)}
      />
      <Text style={styles.name}>
        {name}
      </Text>
        <TouchableOpacity style={styles.button} onPress={openPDF}>
            <Text style={styles.buttonText}>Open PDF</Text>
        </TouchableOpacity>
      <Text style={styles.uri}>
        {uri}
      </Text>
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
console.log(files);
  setRenameVisible(false);

  router.replace({
    pathname: "/pdfviewer",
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
    await deletePDF();
  }}
/>
<FilePropertiesModal
  visible={propertiesVisible}
  file={{
    id: id ?? "",
    name: name ?? "",
    uri: uri ?? "",
    type: "pdf",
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

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  name: {
    color: "#00E676",
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },

  uri: {
    color: "#AAA",
    fontSize: 14,
    textAlign: "center",
  },

  button:{
    backgroundColor: '#00c853',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 30,
  },
  buttonContainer: {
  flexDirection: "row",
  justifyContent: "space-evenly",
  marginTop: 40,
  width: "100%",
},

shareButton: {
  backgroundColor: "#00C853",
  paddingVertical: 14,
  paddingHorizontal: 30,
  borderRadius: 12,
  flexDirection: "row",
  alignItems: "center",
},

deleteButton: {
  backgroundColor: "#D32F2F",
  paddingVertical: 14,
  paddingHorizontal: 30,
  borderRadius: 12,
  flexDirection: "row",
  alignItems: "center",
},

buttonText: {
  color: "white",
  fontWeight: "bold",
  marginLeft: 8,
  fontSize: 16,
},
});