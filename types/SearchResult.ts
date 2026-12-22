export type SearchType =
  | "note"
  | "pdf"
  | "document"
  | "image";

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: SearchType;
  uri?: string;
}