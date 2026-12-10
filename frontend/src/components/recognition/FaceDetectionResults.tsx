
interface FaceDetectionResultsProps {
    imageUrl: string;
  }
  
  export default function FaceDetectionResults({
    imageUrl,
  }: FaceDetectionResultsProps) {
    return (
      <section className="mt-6 space-y-5 rounded-xl border bg-white p-6">
  
        {/* Heading */}
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Face Detection Results
          </h2>
  
          <p className="mt-1 text-sm text-gray-500">
            Visual preview of the detected face region.
          </p>
        </div>
  
        {/* Photograph with sample bounding box */}
        <div className="rounded-xl bg-gray-50 p-4">
  
          <h3 className="mb-3 font-semibold text-gray-800">
            Face Detection Preview
          </h3>
  
          <div className="flex justify-center">
  
            <div className="relative inline-block max-w-full">
  
              <img
                src={imageUrl}
                alt="Face detection preview"
                className="block max-h-96 max-w-full rounded-lg object-contain"
              />
  
              {/* Illustrative bounding box */}
              <div
                className="absolute rounded-lg border-4 border-green-500"
                style={{
                  top: "15%",
                  left: "25%",
                  width: "50%",
                  height: "65%",
                }}
              >
                <span className="absolute -top-7 left-0 whitespace-nowrap rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white">
                  Sample Face
                </span>
              </div>
  
            </div>
  
          </div>
  
          <p className="mt-4 text-center text-xs text-gray-500">
            Illustrative bounding box only. Actual face coordinates
            will come from the detection backend later.
          </p>
  
        </div>
  
        {/* Detection summary */}
        <div className="space-y-3">
  
          <h3 className="font-semibold text-gray-900">
            Detection Summary
          </h3>
  
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
  
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Sample face regions
              </p>
  
              <p className="mt-1 text-2xl font-bold text-gray-900">
                1
              </p>
            </div>
  
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Detection status
              </p>
  
              <p className="mt-1 font-semibold text-green-700">
                Preview generated
              </p>
            </div>
  
          </div>
  
        </div>
  
        {/* Identity information */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
  
          <h3 className="font-semibold text-amber-900">
            Identity Information
          </h3>
  
          <p className="mt-2 text-sm text-amber-800">
            Unknown person (sample label).
          </p>
  
          <p className="mt-2 text-xs text-amber-700">
            This is not an actual recognition result. The identity
            will be determined only after the recognition backend
            is connected.
          </p>
  
        </div>
  
        {/* Demo notice */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
  
          <p className="font-semibold text-blue-900">
            Day 11 Demo Mode
          </p>
  
          <p className="mt-1 text-sm text-blue-800">
            The displayed bounding box and sample result are
            illustrative. No machine-learning face detection
            or recognition has been performed.
          </p>
  
        </div>
  
      </section>
    );
  }
  