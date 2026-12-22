import { loadFiles } from "@/services/StorageService";
import { FileItem } from "@/types/FileItem";
import { Stack, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ImagesScreen() {
  const [images, setImages] = useState<FileItem[]>([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {

      loadImages();
    }, [])
  );


  const loadImages = async () => {
    const files = await loadFiles();
    const imageFiles = files.filter((file) => file.type === "image");
    setImages(imageFiles);
  };

  return (
    <>
    <Stack.Screen
      options={{
        title: "Gallery",
        headerBackTitle: "Home",
      }}
    />
    <View style={styles.container}>

      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ListEmptyComponent={
          <Text style={styles.empty}>No images saved yet.</Text>
        }
        renderItem={({ item }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => {
      router.push({
        pathname: "/viewer",
        params: {
          id: item.id,
          uri: item.uri,
          name: item.name,
        },
      });
    }}
  >
    <Image source={{ uri: item.uri }} style={styles.image} />
  </TouchableOpacity>
)}
      />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    paddingHorizontal: 12,
    paddingTop: 15,
  },

  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
  },

  card: {
    width: "48%",
    aspectRatio: 1,
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#222",
  },

  image: {
    width: "100%",
    height: "100%",
  },
});