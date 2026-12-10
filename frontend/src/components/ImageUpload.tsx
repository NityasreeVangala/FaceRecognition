
import { useState } from "react";
import { uploadImage } from "../api/upload";

export default function ImageUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    setMessage("");
    setError("");

    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      setFile(null);
      setPreview("");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size must be 10 MB or less.");
      setFile(null);
      setPreview("");
      return;
    }

    setFile(selectedFile);

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await uploadImage(file);

      setMessage(
        `${response.message}. File: ${response.filename}`
      );
    } catch (err: any) {
      console.error("Upload failed:", err);

      setError(
        err.response?.data?.detail ||
        "Upload failed. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border p-6 shadow-sm">
      <h2 className="text-xl font-semibold">
        Upload Photographs
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Select a photograph to send to the backend.
      </p>

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="mt-5 block w-full text-sm"
      />

      {preview && (
        <div className="mt-5">
          <h3 className="mb-2 font-medium">
            Image Preview
          </h3>

          <img
            src={preview}
            alt="Selected photograph"
            className="h-48 w-48 rounded-lg border object-cover"
          />

          <p className="mt-2 text-sm text-gray-500">
            {file?.name}
          </p>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Image"}
      </button>

      {message && (
        <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-800">
          {message}
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-100 p-3 text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
