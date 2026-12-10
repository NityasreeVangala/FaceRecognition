
import { useState } from "react";

import BackendStatus from "./components/BackendStatus";
import ImageUpload from "./components/ImageUpload";
import UploadPhotos from "./components/upload/UploadPhotos";

type Tab = "upload" | "identify";

function App() {

  const [activeTab, setActiveTab] = useState<Tab>("upload");

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="mx-auto max-w-6xl">

        <header className="mb-8">

          <h1 className="text-3xl font-bold">
            Face Recognition System
          </h1>

          <p className="mt-2 text-gray-500">
            Register people and identify faces.
          </p>

        </header>

        <div className="mb-6">
          <BackendStatus />
        </div>

        <div className="mb-8 flex gap-3 border-b">

          <button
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

        {activeTab === "upload" && (
          <UploadPhotos />
        )}

        {activeTab === "identify" && (
          <div className="rounded-xl border bg-white p-8">

            <h2 className="text-xl font-semibold">
              Identify Faces
            </h2>

            <p className="mt-2 text-gray-500">
              The face identification interface
              will be developed in a later stage.
            </p>

          </div>
        )}

      </div>

    </main>
  );
}

export default App;
