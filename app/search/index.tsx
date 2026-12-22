import EmptySearch from "@/components/EmptySearch";
import FilterChip from "@/components/FilterChip";
import SearchCard from "@/components/SearchCard";
import SearchInput from "@/components/SearchInput";
import SearchSection from "@/components/SearchSection";
import { searchEverything } from "@/services/SearchService";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";


export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const [noteResults, setNoteResults] = useState<any[]>([]);
  const [pdfResults, setPdfResults] = useState<any[]>([]);
  const [documentResults, setDocumentResults] = useState<any[]>([]);
  const [imageResults, setImageResults] = useState<any[]>([]);

  useEffect(() => {
  const performSearch = async () => {
    if (!query.trim()) {
      setNoteResults([]);
      setPdfResults([]);
      setDocumentResults([]);
      setImageResults([]);
      return;
    }

    const results:{ notes: any[]; pdfs: any[]; documents: any[]; images: any[] } = await searchEverything(query);

    setNoteResults(results.notes);
    setPdfResults(results.pdfs);
    setDocumentResults(results.documents);
    setImageResults(results.images);
  };

  performSearch();
}, [query]);

  const hasResult = noteResults.length > 0 || pdfResults.length > 0 || documentResults.length > 0 || imageResults.length > 0;

  const showNotes =
  selectedFilter === "All" || selectedFilter === "Notes";

  const showPDFs =
  selectedFilter === "All" || selectedFilter === "PDFs";

  const showDocs =
  selectedFilter === "All" || selectedFilter === "Docs";

  const showImages =
  selectedFilter === "All" || selectedFilter === "Images";
  return (
    <View style={styles.container}>

      <SearchInput
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        {["All", "Notes", "PDFs", "Docs", "Images"].map((item) => (
          <FilterChip
            key={item}
            title={item}
            selected={selectedFilter === item}
            onPress={() => setSelectedFilter(item)}
          />
        ))}
      </ScrollView>

      <ScrollView
  showsVerticalScrollIndicator={false}
>
{showNotes && (
  <SearchSection
    title="📝 Notes"
    count={noteResults.length}
  >
    {noteResults.map((note) => (
      <SearchCard
        key={note.id}
        icon="note-text"
        title={note.title}
        subtitle={note.subtitle}
        onPress={() =>
          router.push({
            pathname: "/notes/viewer",
            params: { id: note.id },
          })
        }
      />
    ))}
  </SearchSection>
)}
{showPDFs && (
  <SearchSection
  title="📄 PDFs"
  count={pdfResults.length}
>
  {pdfResults.map((pdf) => (
    <SearchCard
      key={pdf.id}
      icon="file-pdf-box"
      title={pdf.title}
      subtitle={pdf.subtitle}
      onPress={() =>
        router.push({
          pathname: "/pdfviewer",
          params: {
            uri: pdf.uri,
            name: pdf.title,
          },
        })
      }
    />
  ))}
</SearchSection>
)}
{showDocs && (
  <SearchSection
    title="📂 Documents"
    count={documentResults.length}
  >
    {documentResults.map((doc) => (
    <SearchCard
      key={doc.id}
      icon="file-document"
      title={doc.title}
      subtitle={doc.subtitle}
      onPress={() =>
        router.push({
          pathname: "/documentviewer",
          params: {
            uri: doc.uri,
            name: doc.title,
          },
        })
      }
    />
  ))}
</SearchSection>
)}
{showImages && (
  <SearchSection
    title="🖼 Images"
    count={imageResults.length}
  >
    {imageResults.map((image) => (
      <SearchCard
        key={image.id}
        icon="image"
        title={image.title}
        subtitle={image.subtitle}
      onPress={() =>
        router.push({
          pathname: "/viewer",
          params: {
            uri: image.uri,
            name: image.title,
          },
        })
      }
    />
  ))}
</SearchSection>
)}
  {query.trim() !== "" && !hasResult && (
    <EmptySearch />
  )}

</ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 16,
  },

  filterContainer: {
    marginBottom: 0,
  },
});