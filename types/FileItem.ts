export interface FileItem {
  id: string;
  name: string;
  uri?: string;
  type: "image" | "pdf" | "document" | "text";
  label?: string;
  createdAt: string;
}