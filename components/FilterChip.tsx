import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

type Props = {
  title: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && styles.selected,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#222",
    paddingHorizontal: 18,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
    marginRight: 10,
  },

  selected: {
    backgroundColor: "#00C853",
  },

  text: {
    color: "#fff",
    fontWeight: "600",
  },

  selectedText: {
    color: "#fff",
  },
});