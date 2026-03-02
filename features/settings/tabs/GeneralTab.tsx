import { User } from "@/lib/types/user";

export default function GeneralTab({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">
        Informations générales
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Input label="Prénom" value={user.firstName} />
        <Input label="Nom" value={user.lastName} />
        <Input label="Email" value={user.email} />
        <Input label="Téléphone" value={user.phone || ""} />
      </div>

      <button className="bg-primary text-white px-4 py-2 rounded-lg">
        Enregistrer
      </button>
    </div>
  );
}

function Input({ label, value }: any) {
  return (
    <div>
      <label className="text-sm text-gray-500">
        {label}
      </label>
      <input
        defaultValue={value}
        className="w-full mt-1 border rounded-lg px-3 py-2"
      />
    </div>
  );
}