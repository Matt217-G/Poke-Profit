import { useLogStore } from "../store/useLogStore";
import { useState } from "react";

type LogCardProps = {
  id: number;
  status: string;
  species: string;
  intent: string | null;
  p1_cost: number;
  p2_cost: number;
  sell_price: number | null;
};

export const LogCard = ({
  id,
  species,
  status,
  intent,
  p1_cost,
  p2_cost,
  sell_price,
}: LogCardProps) => {
  const fetchLogs = useLogStore((state) => state.fetchLogs);
  const [showPopup, setShowPopup] = useState(false);
  const [price, setPrice] = useState("");
  const handleDelete = async () => {
    await fetch(`http://localhost:3001/logs/${id}`, { method: "DELETE" });
    fetchLogs();
  };

  const handleHatched = async (intent: string) => {
    await fetch(`http://localhost:3001/logs/${id}`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        status: "hatched",
        hatched_at: new Date().toISOString(),
        intent,
      }),
    });
    setShowPopup(false);
    fetchLogs();
  };

  const handleSell = async () => {
    await fetch(`http://localhost:3001/logs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "sold",
        sell_price: Number(price),
        sold_at: new Date().toISOString(),
      }),
    });
    fetchLogs();
  };

  return (
    <div className="rounded-lg p-4 bg-amber-950 text-amber-50">
      <p className="text-lg font-bold">{species}</p>
      <p className="capitalize">{status}</p>

      {status === "sold" && sell_price !== null && (
        <div
          className={
            sell_price - (p1_cost + p2_cost) >= 0
              ? "text-green-400"
              : "text-red-400"
          }
        >
          Profit: {sell_price - (p1_cost + p2_cost)}
        </div>
      )}

      {status === "active" && (
        <button
          className="hover:bg-green-600 bg-green-400 rounded-sm px-1 py-1 mr-2"
          onClick={() => setShowPopup(true)}
        >
          Hatch
        </button>
      )}
      {status === "hatched" && intent === "sell" && (
        <div className="my-2">
          <input
            className="rounded-sm px-1 py-1 bg-amber-950"
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button
            className="rounded-sm px-1 py-1 bg-yellow-600 mr-2"
            onClick={handleSell}
          >
            Mark sold
          </button>
        </div>
      )}

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60">
          <div className="rounded-lg bg-amber-900 p-6">
            <p className="text-amber-50 font-bold">Sell or keep {species} </p>
            <button
              onClick={() => handleHatched("sell")}
              className="rounded-sm bg-green-700 hover:bg-green-500 px-3 py-1 mr-2"
            >
              Sell
            </button>
            <button
              onClick={() => handleHatched("keep")}
              className="rounded-sm bg-blue-700 hover:bg-blue-500 px-3 py-1 mr-2"
            >
              Keep
            </button>
            <button
              onClick={() => setShowPopup(false)}
              className="bg-gray-700 text-amber-50 hover:bg-gray-500 rounded-sm px-3 py-1 mr-2"
            >
              Cancel
            </button>
          </div>
        </div>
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
