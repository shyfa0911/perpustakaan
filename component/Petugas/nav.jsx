export default function Header({ title }) {
  return (
    <header className="flex items-center justify-between">
      <h2 className="text-3xl font-bold text-gray-800">{title}</h2>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">Petugas</div>
        <img
          src="/assets/user.png"
          alt="profile"
          className="w-10 h-10 rounded-full border"
        />
      </div>
    </header>
  );
}
