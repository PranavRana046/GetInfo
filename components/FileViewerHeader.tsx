import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  fileName: string;
  onBack: () => void;
  onShare: () => void;
  onRename: () => void;
  onDelete: () => void;
  onDetails: () => void;
};

export default function FileViewerHeader({
  fileName,
  onBack,
  onShare,
  onRename,
  onDelete,
  onDetails,
}: Props) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack}>
        <MaterialCommunityIcons
          name="arrow-left"
          size={28}
          color="white"
        />
      </TouchableOpacity>

      <Text
        style={styles.title}
        numberOfLines={1}
      >
        {fileName}
      </Text>

      <View style={styles.actions}>

        <TouchableOpacity onPress={onRename}>
          <MaterialCommunityIcons
            name="pencil-outline"
            size={24}
            color="white"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.icon}
          onPress={onShare}
        >
          <MaterialCommunityIcons
            name="share-variant"
            size={24}
            color="white"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.icon}
          onPress={onDelete}
        >
          <MaterialCommunityIcons
            name="delete-outline"
            size={24}
            color="white"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.icon}
          onPress={onDetails}
        >
          <MaterialCommunityIcons
            name="information-outline"
            size={24}
            color="white"
          />
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    marginHorizontal: 20,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    marginLeft: 18,
  },
});