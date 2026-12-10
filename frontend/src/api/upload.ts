
import apiClient from "./client";

// Details of each uploaded photograph
export interface UploadedFile {
  filename: string;
  original_filename: string;
  size_bytes: number;
  content_type: string;
}

// Response received from FastAPI
export interface UploadResponse {
  message: string;
  person_id: string;
  person_name: string;
  uploaded_count: number;
  files: UploadedFile[];
}

// Function to upload photographs
export const uploadPhotos = async (
  personName: string,
  files: File[]
): Promise<UploadResponse> => {

  const formData = new FormData();

  // Add person's name
  formData.append("person_name", personName);

  // Add all photographs
  files.forEach((file) => {
    formData.append("files", file);
  });

  // Send request to FastAPI
  const response = await apiClient.post<UploadResponse>(
    "/api/v1/upload",
    formData
  );

  // Return backend response
  return response.data;
};
