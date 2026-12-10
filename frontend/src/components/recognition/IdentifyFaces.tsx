
import { useEffect, useRef, useState } from "react";
import FaceDetectionResults from "./FaceDetectionResults";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function IdentifyFaces() {
  const [selectedFile, setSelectedFile] = useState<File | null>(
    null
  );

  const [preview, setPreview] = useState("");

  const [error, setError] = useState("");

  const [isDragging, setIsDragging] = useState(false);

  const [showDemoDetection, setShowDemoDetection] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Create a temporary preview URL for the selected image.
  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(selectedFile);

    setPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [selectedFile]);

  // Validate and select an image.
  const handleFile = (file: File | undefined) => {
    setError("");
    setShowDemoDetection(false);

    if (!file) {
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setSelectedFile(null);
      setError(
        "Invalid image format. Please select JPG, PNG or WEBP."
      );
      return;
    }

    if (file.size === 0) {
      setSelectedFile(null);
      setError("The selected image is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setSelectedFile(null);
      setError("Image size must not exceed 10 MB.");
      return;
    }

    setSelectedFile(file);
  };

  // Handle file input selection.
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    handleFile(file);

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

  // Handle dropped image.
  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    handleFile(file);
  };

  // Remove selected image.
  const removeImage = () => {
    setSelectedFile(null);
    setPreview("");
    setError("");
    setShowDemoDetection(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Show the Day 11 demonstration results.
  const handleIdentify = () => {
    if (!selectedFile) {
      setError("Please select a photograph first.");
      return;
    }

    setShowDemoDetection(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold">
          Identify Faces
        </h1>

        <p className="mt-2 text-gray-500">
          Upload a photograph to identify a registered person.
        </p>
      </div>

      {/* Image upload section */}
      <div className="space-y-3">

        <h2 className="font-semibold text-lg">
          Upload Photograph
        </h2>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-blue-400"
          }`}
        >
          <div className="text-4xl mb-3">
            🔍
          </div>

          <h3 className="font-semibold text-lg">
            Drag and drop a photograph here
          </h3>

          <p className="mt-2 text-gray-500">
            Or click to browse your computer
          </p>

          <p className="mt-2 text-sm text-gray-400">
            JPG, JPEG, PNG, WEBP · Maximum 10 MB
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={handleFileChange}
          />
        </div>

      </div>

      {/* Error message */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Selected image preview */}
      {selectedFile && preview && (
        <div className="space-y-4 rounded-xl border bg-white p-5">

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Selected Photograph
            </h2>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
              Image selected
            </span>
          </div>

          <div className="flex justify-center rounded-lg bg-gray-50 p-4">
            <img
              src={preview}
              alt="Selected photograph"
              className="max-h-80 max-w-full rounded-lg object-contain"
            />
          </div>

          <div className="space-y-1 text-sm text-gray-600">
            <p>
              <strong>File name:</strong> {selectedFile.name}
            </p>

            <p>
              <strong>File size:</strong>{" "}
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>

            <p>
              <strong>File type:</strong> {selectedFile.type}
            </p>
          </div>

          <button
            type="button"
            onClick={removeImage}
            className="rounded-lg border border-red-300 px-4 py-2 text-red-600 hover:bg-red-50"
          >
            Remove Photograph
          </button>

        </div>
      )}

      {/* Identify button */}
      <button
        type="button"
        onClick={handleIdentify}
        disabled={!selectedFile}
        className="w-full rounded-lg bg-blue-600 p-4 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        Show Face Detection Preview
      </button>

      {/* Recognition results */}
      {!showDemoDetection && (
        <div className="space-y-3 rounded-xl border bg-white p-6">

          <h2 className="text-xl font-bold">
            Recognition Results
          </h2>

          <div className="rounded-lg bg-gray-50 p-6 text-center">

            <div className="mb-2 text-3xl">
              👤
            </div>

            <p className="font-medium text-gray-700">
              No results available yet.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Select a photograph and click the button to
              display the Day 11 detection preview.
            </p>

          </div>

        </div>
      )}

      {/* Day 11: Face detection results component */}
      {showDemoDetection && preview && (
        <FaceDetectionResults imageUrl={preview} />
      )}

    </div>
  );
}
