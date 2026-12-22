// import { hasPin } from "@/services/SecurityService";
// import { router } from "expo-router";
// import { useEffect } from "react";
// import {
//     ActivityIndicator,
//     StyleSheet,
//     Text,
//     View,
// } from "react-native";

// export default function Index() {
//   useEffect(() => {
//     const checkSecurity = async () => {
//       const pinExists = await hasPin();

//       if (pinExists) {
//         router.replace("/lock");
//       } else {
//         router.replace("/lock/setup");
//       }
//     };

//     checkSecurity();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <ActivityIndicator size="large" color="#00C853" />

//       <Text style={styles.text}>
//         Checking Security...
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#111",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   text: {
//     color: "white",
//     marginTop: 20,
//     fontSize: 16,
//   },
// });

import { Redirect } from "expo-router";

export default function Index(){
  return<Redirect href="/(tabs)"/>
}