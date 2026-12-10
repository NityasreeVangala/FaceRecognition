
import BackendStatus from "./components/BackendStatus";
import ImageUpload from "./components/ImageUpload";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl">

        <header className="mb-8">
          <h1 className="text-3xl font-bold">
            Face Recognition System
          </h1>

          <p className="mt-2 text-gray-500">
            Manage photographs and connect to
            the recognition backend.
          </p>
        </header>

        <div className="mb-6">
          <BackendStatus />
        </div>

        <ImageUpload />

      </div>
    </main>
  );
}

export default App;
