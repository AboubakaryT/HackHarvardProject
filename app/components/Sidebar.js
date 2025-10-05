export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", href: "#" },
    { name: "Income & Expenses", href: "#" },
    { name: "Savings", href: "#" },
    { name: "Investments", href: "#" },
  ];

  return (
    <div className="h-screen w-64 bg-blue-500 text-white flex flex-col p-6 ">
      <h1 className="text-2xl font-bold mb-10 ">FinSight</h1>
      <nav className="flex flex-col gap-4">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="hover:bg-gray-700 px-4 py-2 rounded transition-colors"
          >
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );
}