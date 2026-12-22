import { loadFiles } from "@/storage/files";
import { FileItem } from "@/types/FileItem";
import { loadNotes } from "./NoteStorageService";

export async function searchEverything(query: string): Promise<{
  notes: any[];
  pdfs: any[];
  documents: any[];
  images: any[];
}> {
  const search = query.toLowerCase().trim();

  const notes = await loadNotes();
  const files: FileItem[] = await loadFiles();

  const noteResults = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(search) ||
        note.content.toLowerCase().includes(search)
    )
    .map((note) => ({
      id: note.id,
      title: note.title,
      subtitle: note.content,
      type: "note",
    }));

  const pdfResults = files
    .filter(
      (file) =>
        file.type === "pdf" &&
        file.name.toLowerCase().includes(search)
    )
    .map((file) => ({
      id: file.id,
      title: file.name,
      subtitle: "PDF",
      type: "pdf",
      uri: file.uri,
    }));

  const documentResults = files
    .filter(
      (file) =>
        file.type === "document" &&
        file.name.toLowerCase().includes(search)
    )
    .map((file) => ({
      id: file.id,
      title: file.name,
      subtitle: "Document",
      type: "document",
      uri: file.uri,
    }));
  const imageResults = files
  .filter(
    (file) =>
      file.type === "image" &&
      file.name.toLowerCase().includes(search)
  )
  .map((file) => ({
    id: file.id,
    title: file.name,
    subtitle: "Image",
    type: "image",
    uri: file.uri,
  }));
  return {
    notes: noteResults,
    pdfs: pdfResults,
    documents: documentResults,
    images: imageResults,
  };
}