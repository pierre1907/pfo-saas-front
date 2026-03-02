export default function AdminUsersTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">
        Gestion des utilisateurs
      </h2>

      <button className="bg-primary text-white px-4 py-2 rounded-lg">
        Ajouter utilisateur
      </button>

      <div className="border rounded-lg p-4">
        <p>Liste utilisateurs (mock)</p>
      </div>
    </div>
  );
}