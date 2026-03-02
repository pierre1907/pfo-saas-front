export default function PreferencesTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">
        Préférences
      </h2>

      <div className="flex justify-between">
        <span>Thème sombre</span>
        <input type="checkbox" />
      </div>

      <div className="flex justify-between">
        <span>Langue</span>
        <select className="border rounded px-2 py-1">
          <option>Français</option>
          <option>English</option>
          <option>Wolof</option>
        </select>
      </div>
    </div>
  );
}