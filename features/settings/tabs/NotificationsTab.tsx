export default function NotificationsTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">
        Notifications
      </h2>

      <Toggle label="Notifications email" />
      <Toggle label="Notifications système" />
    </div>
  );
}

function Toggle({ label }: any) {
  return (
    <div className="flex justify-between items-center">
      <span>{label}</span>
      <input type="checkbox" />
    </div>
  );
}