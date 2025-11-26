export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border">
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-3xl font-bold mt-2 text-blue-600">{value}</h3>
    </div>
  );
}
