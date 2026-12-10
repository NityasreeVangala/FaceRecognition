
import { useEffect, useState } from "react";

interface ModelTrainingProps {
  personName: string;
  uploadedCount: number;
}

type TrainingStatus = "idle" | "running" | "completed";

const trainingStages = [
  {
    title: "Photographs uploaded",
    description: "Your photographs have been received.",
  },
  {
    title: "Validating photographs",
    description: "Checking the uploaded photographs.",
  },
  {
    title: "Extracting face embeddings",
    description: "Preparing numerical face representations.",
  },
  {
    title: "Training classifier",
    description: "Preparing the identity classification model.",
  },
  {
    title: "Model ready",
    description: "The model is ready for identification.",
  },
];

function ModelTraining({
  personName,
  uploadedCount,
}: ModelTrainingProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<TrainingStatus>("idle");

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((previousProgress) =>
        Math.min(previousProgress + 5, 100)
      );
    }, 500);

    return () => window.clearInterval(interval);
  }, [status]);

  useEffect(() => {
    if (progress === 100 && status === "running") {
      setStatus("completed");
    }
  }, [progress, status]);

  const currentStage =
    progress === 100
      ? 4
      : Math.min(Math.floor(progress / 20), 4);

  const startTraining = () => {
    if (uploadedCount <= 0) {
      return;
    }

    setProgress(0);
    setStatus("running");
  };

  const resetTraining = () => {
    setProgress(0);
    setStatus("idle");
  };

  return (
    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Model Training
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Prepare a face recognition model for{" "}
            <span className="font-semibold text-gray-800">
              {personName}
            </span>
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${
            status === "completed"
              ? "bg-green-100 text-green-700"
              : status === "running"
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {status === "completed"
            ? "Model Ready (Demo)"
            : status === "running"
            ? "Training in progress"
            : "Waiting to start"}
        </span>
      </div>

      <div className="mt-6 rounded-xl bg-gray-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Uploaded photographs
          </span>

          <span className="font-semibold text-gray-900">
            {uploadedCount}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Training progress
          </span>

          <span className="text-lg font-bold text-blue-600">
            {progress}%
          </span>
        </div>

        <div
          className="mt-3 h-3 w-full overflow-hidden rounded-full bg-gray-200"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Demo training progress"
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-7">
        <h3 className="mb-5 font-semibold text-gray-900">
          Training stages
        </h3>

        <div className="space-y-5">
          {trainingStages.map((stage, index) => {
            const isCompleted =
              status === "completed" || index < currentStage;

            const isActive =
              status === "running" && index === currentStage;

            return (
              <div key={stage.title} className="flex gap-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    isCompleted
                      ? "bg-green-100 text-green-700"
                      : isActive
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {isCompleted ? "✓" : index + 1}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-medium text-gray-900">
                      {stage.title}
                    </h4>

                    <span
                      className={`text-xs font-semibold ${
                        isCompleted
                          ? "text-green-600"
                          : isActive
                          ? "text-blue-600"
                          : "text-gray-400"
                      }`}
                    >
                      {isCompleted
                        ? "Completed"
                        : isActive
                        ? "In progress"
                        : "Waiting"}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        {status === "idle" && (
          <button
            onClick={startTraining}
            disabled={uploadedCount <= 0}
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Start Model Building
          </button>
        )}

        {status === "running" && (
          <button
            disabled
            className="cursor-not-allowed rounded-lg bg-gray-300 px-5 py-3 font-medium text-gray-600"
          >
            Training in progress...
          </button>
        )}

        {status === "completed" && (
          <button
            onClick={resetTraining}
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            Run Demo Again
          </button>
        )}
      </div>

      <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Demo mode: This progress is simulated for the Day 9 interface.
        Actual face detection, FaceNet embedding extraction and SVM
        training will be connected in later development stages.
      </p>
    </section>
  );
}

export default ModelTraining;
