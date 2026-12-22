import AddButton from '@/components/AddButton';
import AddDocumentSheet from '@/components/AddDocumentSheet';
import CategoryCard from '@/components/CategoryCard';
import Header from '@/components/Header';
import LockOverlay from '@/components/LockOverlay';
import RecentFiles from '@/components/RecentFiles';
import SearchBar from '@/components/SearchBar';
import SetupPinOverlay from '@/components/SetupPinOverlay';
import { hasPin } from '@/services/SecurityService';
import { loadFiles, saveFiles } from '@/services/StorageService';
import { FileItem } from '@/types/FileItem';
import BottomSheet from '@gorhom/bottom-sheet';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, ScrollView, StyleSheet, Text, View } from 'react-native';
export default function HomeScreen() {
  const sheetRef = useRef<BottomSheet>(null);
  const appState = useRef(AppState.currentState);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [showSetupPin, setShowSetupPin] = useState(false);
  const [showLock, setShowLock] = useState(false);
  useEffect(() => {
  const checkSecurity = async () => {
    const exists = await hasPin();

    console.log("PIN Exists =", exists);

    if (exists) {
      setShowLock(true);
    } else {
      setShowSetupPin(true);
    }
  };

  checkSecurity();
}, []);

useEffect(() => {
  const subscription = AppState.addEventListener(
    "change",
    (nextState) => {
      if (
        appState.current === "active" &&
        nextState === "background"
      ) {
        console.log("App moved to background");

        hasPin().then((exists) => {
          if (exists) {
            setShowLock(true);
          }
        });
      }

      appState.current = nextState;
    }
  );

  return () => subscription.remove();
}, []);

  useFocusEffect(
  useCallback(() => {
    loadStoredFiles();
  }, [])
);

  const loadStoredFiles = async () => {
    const storedFiles = await loadFiles();
    setFiles(storedFiles);
  };
  const handleAddFile = async (file: FileItem) => {
  const updatedFiles = [file, ...files];

  setFiles(updatedFiles);

  await saveFiles(updatedFiles);

  console.log("Saved:", updatedFiles);
  };
  const openSheet = () => {
    sheetRef.current?.expand();
  };
 console.log("showSetupPin =", showSetupPin);
console.log("showLock =", showLock);
  return (
  <View style={styles.container}>

    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Header />
      <SearchBar />
      <AddButton onPress={openSheet} />

      <Text style={styles.heading}>Categories</Text>

      <View style={styles.grid}>
        <CategoryCard 
          icon="📄" 
          title="Documents"
          onPress={() => router.push("/documents")} 
        />
        <CategoryCard
          icon="🖼"
          title="Images"
          onPress={() => router.push("/images")}
        />
        <CategoryCard 
          icon="📕" 
          title="PDFs"
          onPress={() => router.push("/pdfs")}
        />
        <CategoryCard 
          icon="🏷" 
          title="Notes"
          onPress={() => router.push("/notes")}
        />
      </View>

      <RecentFiles files={files} />
    </ScrollView>

    <AddDocumentSheet
      sheetRef={sheetRef}
      onAddFile={handleAddFile}
    />
    {showSetupPin && (
  <SetupPinOverlay
    onComplete={() => {
      setShowSetupPin(false);
      setShowLock(false);
    }}
  />
)}

{showLock && (
  <LockOverlay
    onUnlock={() => setShowLock(false)}
  />
)}
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  scrollContent: {
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#00ff88',
  },

  subtitle: {
    color: '#ffffff',
    fontSize: 17,
    marginTop: 10,
    marginBottom: 35,
  },

  button: {
    backgroundColor: '#00ff88',
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 12,
    marginBottom: 35,
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },

  heading: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginLeft: 25,
    marginBottom: 20,
  },

  card: {
    width: '90%',
    backgroundColor: '#222',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },

  cardText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  grid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});