export default function SecurityTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">
        Sécurité du compte
      </h2>

      <button className="bg-primary text-white px-4 py-2 rounded-lg">
        Changer mot de passe
      </button>

      <div className="flex justify-between items-center">
        <span>Authentification à deux facteurs</span>
        <button className="bg-gray-200 px-3 py-1 rounded">
          Activer
        </button>
      </div>
    </div>
  );
}