import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import FilePropertiesModal from "@/components/FilePropertiesModal";
import FileViewerHeader from "@/components/FileViewerHeader";
import RenameFileModal from "@/components/RenameFileModal";
import { renameFile } from "@/services/StorageService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
//import ImageViewing from "react-native-image-viewing";
import ImageViewing from "@/components/PlatformImageViewer";
export default function ViewerScreen() {
  const { id, uri, name } = useLocalSearchParams<{
    id: string,
    uri: string;
    name: string;
  }>();

  const [visible, setVisible] = useState(true);
  const [renameVisible, setRenameVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [propertiesVisible, setPropertiesVisible] = useState(false);
  const closeViewer = () => {
    setVisible(false);
    router.back();
  };

  const shareImage = async () => {
    if (!uri) return;

    const available = await Sharing.isAvailableAsync();

    if (!available) {
        Alert.alert("Sharing is not available on this device.");
        return;
    }

    await Sharing.shareAsync(uri as string);
  };

  const deleteImage = async () => {
  Alert.alert(
    "Delete Image",
    "Are you sure you want to delete this image?",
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
  <ImageViewing
    images={[{ uri: uri! }]}
    imageIndex={0}
    visible={visible}
    onRequestClose={closeViewer}
    HeaderComponent={() => (
  <FileViewerHeader
    fileName={name ?? ""}
    onBack={closeViewer}
    onRename={() => setRenameVisible(true)}
    onShare={shareImage}
    onDelete={() => setDeleteVisible(true)}
    onDetails={() => setPropertiesVisible(true)}
  />
)}/>
  <RenameFileModal
  visible={renameVisible}
  currentName={name ?? ""}
  onCancel={() => setRenameVisible(false)}
  onSave={async (newName) => {
  if (!id) return;

  await renameFile(id as string, newName);

  setRenameVisible(false);

  router.replace({
    pathname: "/viewer",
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
  onDelete={() => {
    deleteImage();
    setDeleteVisible(false);
  }}
/>

<FilePropertiesModal
  visible={propertiesVisible}
  file={{
    id: id ?? "",
    name: name ?? "",
    uri: uri ?? "",
    type: "image",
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
  },

  header: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    zIndex: 100,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  back: {
    color: "white",
    fontWeight: "bold",
    fontSize: 24,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    maxWidth: "70%",
  },
  headerButtons: {
  flexDirection: "row",
  alignItems: "center",
},

iconButton: {
  marginLeft: 18,
},

icon: {
  color: "white",
  fontSize: 24,
},
});