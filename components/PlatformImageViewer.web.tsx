
import React from "react";
import { Image, StyleSheet, View } from "react-native";

type Props = {
  images: { uri: string }[];
  imageIndex: number;
  visible: boolean;
  onRequestClose: () => void;
  HeaderComponent?: React.ComponentType<any>;
};

export default function PlatformImageViewer({
  images,
  visible,
  HeaderComponent,
}: Props) {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      {HeaderComponent && <HeaderComponent />}

      <Image
        source={{ uri: images[0]?.uri }}
        style={styles.image}
        resizeMode="contain"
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
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
