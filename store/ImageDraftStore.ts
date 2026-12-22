import { FileItem } from "@/types/FileItem";

let draftImage: Partial<FileItem> | null = null;

export function setDraftImage(image: Partial<FileItem>) {
  draftImage = image;
}

export function getDraftImage() {
  return draftImage;
}

export function clearDraftImage() {
  draftImage = null;
}