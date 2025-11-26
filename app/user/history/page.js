import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import Sidebar from "../../../component/User/Sidebar";
import Navbar from "../../../component/User/Navbar";
import History from "../../../component/User/history_peminjaman";

export default async function Homepage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return <p>User tidak ditemukan / belum login</p>;
  }

  return (
    <div className="flex">
      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT GESER */}
      <div>
        <Navbar />

        <div className="p-6">
          <History userId={session.user.id} />
        </div>
      </div>
    </div>
  );
}
