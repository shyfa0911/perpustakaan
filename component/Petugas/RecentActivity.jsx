export default function RecentActivity({ data }) {
  return (
    <ul className="space-y-3">
      {data.map((d) => (
        <li key={d.id} className="p-3 rounded-lg bg-gray-50 border">
          <div className="flex justify-between">
            <div className="text-sm text-gray-700">{d.text}</div>
            <div className="text-xs text-gray-400">{d.time}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
