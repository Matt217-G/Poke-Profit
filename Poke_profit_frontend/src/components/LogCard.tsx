import { data } from "react-router-dom";
import { useLogStore } from "../store/useLogStore";

type LogCardProps = { id: number; status: string; species: string };

export const LogCard = ({ id, species, status }: LogCardProps) => {
  const fetchLogs = useLogStore((state) => state.fetchLogs);

  const handleDelete = async () => {
    await fetch(`http://localhost:3001/logs/${id}`, { method: "DELETE" });
    fetchLogs();
  };

  const handleHatched = async () => {
    await fetch(`http://localhost:3001/logs/${id}`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        status: "hatched",
        hatched_at: new Date().toISOString(),
      }),
    });
    fetchLogs();
  };

  return (
    <div className="rounded-lg p-4 bg-amber-950 text-amber-50">
      <p className="text-lg font-bold">{species}</p>
      <p className="capitalize">{status}</p>
      {status === "active" && (
        <button
          className="hover:bg-green-600 bg-green-400 rounded-sm px-1 py-1 mr-2"
          onClick={handleHatched}
        >
          Hatch
        </button>
      )}

      <button
        className="hover:bg-red-700 bg-red-500 px-1 py-1 rounded-sm"
        onClick={handleDelete}
      >
        Delete
      </button>
    </div>
  );
};
