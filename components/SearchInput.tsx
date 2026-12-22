import { StyleSheet, TextInput } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchInput({
  value,
  onChangeText,
}: Props) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Search notes, PDFs, documents..."
      placeholderTextColor="#777"
      value={value}
      onChangeText={onChangeText}
      autoFocus
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 15,
    fontSize: 17,
    marginBottom: 18,
  },
});