export default function ScanStatusBadge({ status }) {
  const styles = {
    Idle: "bg-gray-700 text-gray-300",
    Running: "bg-yellow-600 text-black",
    Completed: "bg-green-600 text-white",
    Failed: "bg-red-700 text-white",
  };

  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-medium
                  ${styles[status] || styles.Idle}`}
    >
      {status}
    </span>
  );
}
