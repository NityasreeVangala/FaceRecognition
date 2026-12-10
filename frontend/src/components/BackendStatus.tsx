
import { useEffect, useState } from "react";
import { checkBackendHealth } from "../api/health";

type BackendStatusType =
  | "checking"
  | "online"
  | "offline";

export default function BackendStatus() {
  const [status, setStatus] =
    useState<BackendStatusType>("checking");

  const [application, setApplication] = useState("");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const data = await checkBackendHealth();

        if (data.status === "healthy") {
          setStatus("online");
          setApplication(data.application);
        } else {
          setStatus("offline");
        }
      } catch (error) {
        console.error("Backend connection failed:", error);
        setStatus("offline");
      }
    };

    checkConnection();

    const interval = setInterval(checkConnection, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl border p-5 shadow-sm">
      <h2 className="text-lg font-semibold">
        Backend Connection
      </h2>

      <div className="mt-3 flex items-center gap-2">
        <span
          className={`h-3 w-3 rounded-full ${
            status === "online"
              ? "bg-green-500"
              : status === "offline"
              ? "bg-red-500"
              : "bg-yellow-500"
          }`}
        />

        <span className="font-medium">
          {status === "checking"
            ? "Checking connection..."
            : status === "online"
            ? "Backend Online"
            : "Backend Offline"}
        </span>
      </div>

      {application && (
        <p className="mt-2 text-sm text-gray-500">
          {application}
        </p>
      )}
    </div>
  );
}
