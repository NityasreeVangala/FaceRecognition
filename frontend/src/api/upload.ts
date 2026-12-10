
import apiClient from "./client";

export interface UploadResponse {
  message: string;
  filename: string;
  content_type: string;
  size_bytes: number;
}

export const uploadImage = async (
  file: File
): Promise<UploadResponse> => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await apiClient.post<UploadResponse>(
    "/api/v1/upload",
    formData
  );

  return response.data;
};
