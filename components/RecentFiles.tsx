import { FileItem } from "@/types/FileItem";
import { Image, StyleSheet, Text, View } from "react-native";

type Props = {
  files: FileItem[];
};

export default function RecentFiles({ files }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recent Files</Text>

      {files.length === 0 ? (
  <Text style={styles.empty}>No files uploaded yet.</Text>
) : (
  files.slice(0, 5).map((item) => (
    <View key={item.id} style={styles.card}>
      {item.type === "image" && (
        <Image source={{ uri: item.uri }} style={styles.image} />
      )}

      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.type}>{item.type}</Text>
      </View>
    </View>
  ))
)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    marginTop: 30,
  },

  heading: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 30,
  },

  card: {
    backgroundColor: "#1E1E1E",
    padding: 12,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  image: {
    width: 55,
    height: 55,
    borderRadius: 10,
    marginRight: 15,
  },

  name: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  type: {
    color: "#00C853",
  },
});