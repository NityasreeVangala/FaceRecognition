
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

interface DropZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export default function DropZone({
  onFilesSelected,
}: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);

    onFilesSelected(files);

    event.target.value = "";
  };

  const handleDragOver = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    const files = Array.from(
      event.dataTransfer.files
    );

    onFilesSelected(files);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
        isDragging
          ? "border-blue-600 bg-blue-50"
          : "border-gray-300 bg-white hover:border-blue-400"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={handleFileChange}
      />

      <div className="flex flex-col items-center gap-3">

        <div className="rounded-full bg-blue-100 p-4">
          <span className="text-3xl">📸</span>
        </div>

        <h3 className="text-lg font-semibold">
          {isDragging
            ? "Drop your photographs here"
            : "Drag and drop photographs here"}
        </h3>

        <p className="text-sm text-gray-500">
          Or click to browse files from your computer.
        </p>

        <p className="text-xs text-gray-400">
          JPG, JPEG, PNG and WEBP
        </p>

      </div>
    </div>
  );
}
