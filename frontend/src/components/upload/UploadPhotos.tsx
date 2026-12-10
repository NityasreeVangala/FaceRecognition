
import { useState } from "react";

import DropZone from "./DropZone";
import PhotoPreview from "./PhotoPreview";

import type { SelectedPhoto } from "./types";

export default function UploadPhotos() {

  const [personName, setPersonName] = useState("");

  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const MAX_FILE_SIZE = 10 * 1024 * 1024;

  const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  const handleFilesSelected = (files: File[]) => {

    setError("");
    setSuccess("");

    const validPhotos: SelectedPhoto[] = [];
    const errors: string[] = [];

    files.forEach((file) => {

      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`${file.name}: Unsupported file type`);
        return;
      }

      if (file.size === 0) {
        errors.push(`${file.name}: Empty file`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File exceeds 10 MB`);
        return;
      }

      const photo: SelectedPhoto = {
        id: crypto.randomUUID(),
        file: file,
        previewUrl: URL.createObjectURL(file),
      };

      validPhotos.push(photo);

    });

    setPhotos((previousPhotos) => {
      const existingKeys = new Set(
        previousPhotos.map(
          (photo) =>
            `${photo.file.name}-${photo.file.size}-${photo.file.lastModified}`
        )
      );

      const uniqueNewPhotos = validPhotos.filter((photo) => {
        const key =
          `${photo.file.name}-${photo.file.size}-${photo.file.lastModified}`;

        if (existingKeys.has(key)) {
          URL.revokeObjectURL(photo.previewUrl);
          return false;
        }

        existingKeys.add(key);
        return true;
      });

      return [...previousPhotos, ...uniqueNewPhotos];
    });

    if (errors.length > 0) {
      setError(errors.join(". "));
    }

    if (validPhotos.length > 0) {
      setSuccess(
        `${validPhotos.length} valid photograph(s) processed.`
      );
    }

  };

  const handleRemovePhoto = (id: string) => {

    const photoToRemove = photos.find(
      (photo) => photo.id === id
    );

    if (photoToRemove) {
      URL.revokeObjectURL(photoToRemove.previewUrl);
    }

    setPhotos((previousPhotos) =>
      previousPhotos.filter((photo) => photo.id !== id)
    );

    setSuccess("");
  };

  const handleClearAll = () => {

    photos.forEach((photo) => {
      URL.revokeObjectURL(photo.previewUrl);
    });

    setPhotos([]);
    setSuccess("");
    setError("");
  };

  const handleContinue = () => {

    if (!personName.trim()) {
      setError("Please enter the person's name.");
      return;
    }

    if (photos.length === 0) {
      setError("Please select at least one photograph.");
      return;
    }

    setError("");

    setSuccess(
      `${photos.length} photograph(s) are ready for ${personName}.`
    );

  };

  return (
    <div className="space-y-8">

      <div>
        <h2 className="text-2xl font-bold">
          Upload Photos
        </h2>

        <p className="mt-2 text-gray-500">
          Register a person by selecting their photographs.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">

        <label className="mb-2 block font-medium">
          Person's Name
        </label>

        <input
          type="text"
          value={personName}
          onChange={(event) =>
            setPersonName(event.target.value)
          }
          placeholder="Enter person's name"
          className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        />

      </div>

      <DropZone onFilesSelected={handleFilesSelected} />

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      <PhotoPreview
        photos={photos}
        onRemove={handleRemovePhoto}
      />

      {photos.length > 0 && (
        <div className="flex flex-wrap gap-3">

          <button
            onClick={handleClearAll}
            className="rounded-lg border px-5 py-3 hover:bg-gray-50"
          >
            Clear All
          </button>

          <button
            onClick={handleContinue}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Continue
          </button>

        </div>
      )}

    </div>
  );
}
