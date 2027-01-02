import { requireRole } from "@/lib/guard";
import OwnerRequestCard from "@/components/OwnerRequestCard";

export default async function ProfilePage() {
  const { user } = await requireRole();
  return (
    <>
    <div className="max-w-md border-t-4 border-[#b9975b] bg-slate-100 p-6">
      {user.image && <img src={user.image} alt={user.name} className="mb-4 h-24 w-24 rounded-full object-cover" />}
      <h1 className="text-3xl">{user.name}</h1>
      <p>{user.email}</p>
      <p className="mt-2 capitalize">Role: {user.role}</p>
    </div>
    {user.role === "tenant" && <OwnerRequestCard />}
    </>
  );
}
