import { pickDocument, pickImage, pickPDF } from '@/services/FileServices';
import { setDraftImage } from '@/store/ImageDraftStore';
import { FileItem } from '@/types/FileItem';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  sheetRef: any;
  onAddFile: (file: FileItem) => void;
};

export default function AddDocumentSheet({ sheetRef, onAddFile }: Props) {
//   const handleImage = async () => {
//   const image = await pickImage();

//   if (!image) return;

//   const file: FileItem = {
//     id: Date.now().toString(),
//     name: "Image",
//     type: "image",
//     uri: image.uri,
//     createdAt: new Date().toISOString(),
//   };

//   onAddFile(file);

//   sheetRef.current?.close();
// };
const handleImage = async () => {
  const image = await pickImage();

  if (!image) return;

  setDraftImage({
    uri: image.uri,
    type: "image",
  });

  sheetRef.current?.close();

  router.push("/images/details");
};

const handlePDF = async () => {
  const pdf = await pickPDF();

  if (!pdf) return;

  const file: FileItem = {
    id: Date.now().toString(),
    name: pdf.name,
    type: "pdf",
    uri: pdf.uri,
    createdAt: new Date().toISOString(),
  };

  onAddFile(file);

  sheetRef.current?.close();
};

const handleDocument = async () => {
  const document = await pickDocument();

  if (!document) return;

  const file: FileItem = {
    id: Date.now().toString(),
    name: document.name,
    uri: document.uri,
    type: "document",
    createdAt: new Date().toISOString(),
  };

  onAddFile(file);

  sheetRef.current?.close();
};
  return (
    <BottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={['45%']}
      enablePanDownToClose
      backgroundStyle={styles.sheet}
    >
      <BottomSheetView style={styles.container}>

        <Text style={styles.title}>Add Information</Text>

        <Text style={styles.subtitle}>
          Choose what you want to save
        </Text>

        <TouchableOpacity style={styles.option} onPress={handleImage}>
          <Text style={styles.icon}>🖼</Text>
          <Text style={styles.optionText}>Image</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={handlePDF}>
          <Text style={styles.icon}>📄</Text>
          <Text style={styles.optionText}>PDF</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={handleDocument}>
          <Text style={styles.icon}>📄</Text>
          <Text style={styles.optionText}>Document</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.icon}>📝</Text>
          <Text style={styles.optionText}>Text Note</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => sheetRef.current?.close()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

      </BottomSheetView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: '#1B1B1B',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  container: {
    flex: 1,
    padding: 25,
  },

  title: {
    color: '#00C853',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    color: '#999',
    marginBottom: 30,
    fontSize: 16,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },

  icon: {
    fontSize: 26,
    marginRight: 20,
  },

  optionText: {
    color: 'white',
    fontSize: 18,
  },

  cancelButton: {
  marginTop: 20,
  backgroundColor: "#1E1E1E",
  borderWidth: 1,
  borderColor: "#00C833",
  paddingVertical: 15,
  borderRadius: 14,
  alignItems: "center",
},

cancelText: {
  color: "#00C853",
  fontSize: 18,
  fontWeight: "600",
},
});