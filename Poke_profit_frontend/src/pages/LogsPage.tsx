import { useEffect } from "react";
import { useLogStore } from "../store/useLogStore";
import { LogCard } from "../components/LogCard";

function LogsPage() {
  const logs = useLogStore((state) => state.logs);
  const fetchLogs = useLogStore((state) => state.fetchLogs);

  useEffect(() => {
    fetchLogs();
  }, []);
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold text-blue-500">Poke Profit</h1>
      {logs.map((log) => (
        <LogCard
          key={log.id}
          id={log.id}
          species={log.species}
          status={log.status}
          intent={log.intent}
          p1_cost={log.p1_cost}
          p2_cost={log.p2_cost}
          sell_price={log.sell_price}
        />
      ))}
    </div>
  );
}
export default LogsPage;
