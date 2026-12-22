import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  count: number;
  children: React.ReactNode;
};

export default function SearchSection({
  title,
  count,
  children,
}: Props) {
  if (count === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title} ({count})
      </Text>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
   
  },

  title: {
    color: "#00C853",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
});