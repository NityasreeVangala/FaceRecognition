
import { useState } from "react";
import BackendStatus from "./components/BackendStatus";
import UploadPhotos from "./components/upload/UploadPhotos";
import IdentifyFaces from "./components/recognition/IdentifyFaces";

type Tab = "upload" | "identify";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("upload");

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* Application heading */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold">
            Face Recognition System
          </h1>

          <p className="mt-2 text-gray-500">
            Register people and identify faces.
          </p>
        </header>

        {/* Backend connection status */}
        <div className="mb-6">
          <BackendStatus />
        </div>

        {/* Navigation tabs */}
        <div className="mb-8 flex gap-3 border-b">

          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`border-b-2 px-5 py-3 font-medium ${
              activeTab === "upload"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500"
            }`}
          >
            Upload & Train
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("identify")}
            className={`border-b-2 px-5 py-3 font-medium ${
              activeTab === "identify"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500"
            }`}
          >
            Identify Faces
          </button>

        </div>

        {/* Upload and training screen */}
        {activeTab === "upload" && (
          <UploadPhotos />
        )}

        {/* Face identification screen */}
        {activeTab === "identify" && (
          <IdentifyFaces />
        )}

      </div>
    </main>
  );
}

export default App;
