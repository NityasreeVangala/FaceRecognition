
import type { SelectedPhoto } from "./types";

interface PhotoPreviewProps {
  photos: SelectedPhoto[];
  onRemove: (id: string) => void;
}

export default function PhotoPreview({
  photos,
  onRemove,
}: PhotoPreviewProps) {

  if (photos.length === 0) {
    return (
      <div className="mt-6 rounded-lg bg-gray-50 p-8 text-center">
        <p className="text-gray-500">
          No photographs selected yet.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">

      <h3 className="mb-4 text-lg font-semibold">
        Selected Photographs ({photos.length})
      </h3>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">

        {photos.map((photo) => (

          <div
            key={photo.id}
            className="overflow-hidden rounded-xl border bg-white shadow-sm"
          >

            <img
              src={photo.previewUrl}
              alt={photo.file.name}
              className="h-40 w-full object-cover"
            />

            <div className="p-3">

              <p className="truncate text-sm font-medium">
                {photo.file.name}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {(photo.file.size / (1024 * 1024)).toFixed(2)} MB
              </p>

              <button
                onClick={() => onRemove(photo.id)}
                className="mt-3 w-full rounded-lg border border-red-300 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
