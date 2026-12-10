
import { useEffect, useRef, useState } from "react";
import { uploadPhotos } from "../../api/upload";
import ModelTraining from "../training/ModelTraining";

const MAX_FILES = 20;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface SelectedPhoto {
  id: string;
  file: File;
  preview: string;
}

export default function UploadPhotos() {
  const [personName, setPersonName] = useState("");
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");
  const [uploadedPersonId, setUploadedPersonId] = useState("");

  // Day 9: Store information for the training component.
  const [trainingInfo, setTrainingInfo] = useState<{
    personName: string;
    uploadedCount: number;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Release preview URLs when photographs are removed
  // or when the component is unmounted.
  useEffect(() => {
    return () => {
      photos.forEach((photo) => {
        URL.revokeObjectURL(photo.preview);
      });
    };
  }, [photos]);

  // Validate and add photographs.
  const addPhotos = (selectedFiles: File[]) => {
    setUploadError("");
    setUploadSuccess("");
    setUploadedPersonId("");
    setTrainingInfo(null);

    const validPhotos: SelectedPhoto[] = [];
    const errors: string[] = [];

    const remainingSlots = MAX_FILES - photos.length;

    if (selectedFiles.length > remainingSlots) {
      errors.push(
        `You can select only ${remainingSlots} more photographs.`
      );
    }

    for (const file of selectedFiles.slice(0, remainingSlots)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`${file.name}: Unsupported file format.`);
        continue;
      }

      if (file.size === 0) {
        errors.push(`${file.name}: File is empty.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File exceeds 10 MB.`);
        continue;
      }

      validPhotos.push({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      });
    }

    setPhotos((previous) => [
      ...previous,
      ...validPhotos,
    ]);

    if (errors.length > 0) {
      setUploadError(errors.join(" "));
    }
  };

  // Handle normal file selection.
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);

    addPhotos(files);

    event.target.value = "";
  };

  // Handle drag over.
  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(true);
  };

  // Handle drag leave.
  const handleDragLeave = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);
  };

  // Handle dropped files.
  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    const files = Array.from(event.dataTransfer.files);

    addPhotos(files);
  };

  // Remove a selected photograph.
  const removePhoto = (id: string) => {
    setPhotos((previous) =>
      previous.filter((photo) => photo.id !== id)
    );

    setUploadSuccess("");
    setUploadedPersonId("");
    setTrainingInfo(null);
  };

  // Upload photographs to FastAPI.
  const handleUpload = async () => {
    setUploadError("");
    setUploadSuccess("");
    setTrainingInfo(null);

    if (!personName.trim()) {
      setUploadError("Please enter the person's name.");
      return;
    }

    if (photos.length === 0) {
      setUploadError("Please select at least one photograph.");
      return;
    }

    try {
      setIsUploading(true);

      const filesToUpload = photos.map(
        (photo) => photo.file
      );

      const result = await uploadPhotos(
        personName.trim(),
        filesToUpload
      );

      setUploadSuccess(
        `${result.uploaded_count} photographs uploaded successfully for ${result.person_name}.`
      );

      setUploadedPersonId(result.person_id);

      // Day 9: Pass successful upload information
      // to the model training interface.
      setTrainingInfo({
        personName: result.person_name,
        uploadedCount: result.uploaded_count,
      });

      console.log("Backend upload response:", result);

    } catch (error: unknown) {
      console.error("Upload failed:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const response = (
          error as {
            response?: {
              data?: {
                detail?: string;
              };
            };
          }
        ).response;

        setUploadError(
          response?.data?.detail ||
          "Backend rejected the upload."
        );
      } else {
        setUploadError(
          "Unable to connect to the backend. Check whether FastAPI is running."
        );
      }

    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      <div>
        <h1 className="text-2xl font-bold">
          Upload Photographs
        </h1>

        <p className="text-gray-500 mt-2">
          Upload photographs to build your face recognition dataset.
        </p>
      </div>

      {/* Person name */}
      <div className="space-y-2">
        <label className="font-semibold">
          Person Name
        </label>

        <input
          type="text"
          value={personName}
          onChange={(event) =>
            setPersonName(event.target.value)
          }
          placeholder="Enter person's name"
          disabled={isUploading}
          className="w-full border rounded-lg p-3"
        />
      </div>

      {/* Drag and drop area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => {
          if (!isUploading) {
            fileInputRef.current?.click();
          }
        }}
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition ${
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-blue-400"
        }`}
      >
        <div className="text-4xl mb-3">
          📸
        </div>

        <h2 className="font-semibold text-lg">
          Drag and drop photographs here
        </h2>

        <p className="text-gray-500 mt-2">
          Or click to browse your computer
        </p>

        <p className="text-sm text-gray-400 mt-2">
          JPG, JPEG, PNG, WEBP · Maximum 10 MB per image · 20 images
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={handleFileChange}
          disabled={isUploading}
        />
      </div>

      {/* Selected photographs */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">
            Selected Photographs
          </h2>

          <span className="text-sm text-gray-500">
            {photos.length}/{MAX_FILES}
          </span>
        </div>

        {photos.length === 0 ? (
          <p className="text-gray-400 text-center p-6 border rounded-lg">
            No photographs selected yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="border rounded-lg p-2 relative"
              >
                <img
                  src={photo.preview}
                  alt={photo.file.name}
                  className="w-full h-32 object-cover rounded-md"
                />

                <p className="text-xs truncate mt-2">
                  {photo.file.name}
                </p>

                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  disabled={isUploading}
                  className="text-red-600 text-sm mt-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Error message */}
      {uploadError && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg">
          {uploadError}
        </div>
      )}

      {/* Success message */}
      {uploadSuccess && (
        <div className="bg-green-50 text-green-700 p-4 rounded-lg space-y-2">
          <p className="font-semibold">
            Upload successful!
          </p>

          <p>{uploadSuccess}</p>

          <p className="text-sm break-all">
            Person ID: {uploadedPersonId}
          </p>
        </div>
      )}

      {/* Upload button */}
      <button
        type="button"
        onClick={handleUpload}
        disabled={isUploading || photos.length === 0}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg p-4"
      >
        {isUploading
          ? "Uploading Photographs..."
          : "Upload Photographs"}
      </button>

      {/* Day 9: Model training interface */}
      {trainingInfo && (
        <ModelTraining
          personName={trainingInfo.personName}
          uploadedCount={trainingInfo.uploadedCount}
        />
      )}

    </div>
  );
}
