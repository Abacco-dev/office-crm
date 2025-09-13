import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { pathname} = useLocation();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Expenses", path: "/expenses" },
    { name: "Vendors", path: "/vendors" },
  ];

  return (
    <aside className="w-64 bg-indigo-700 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-indigo-600">
        CRM
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-2 rounded-lg ${
              pathname === item.path
                ? "bg-indigo-500 font-semibold"
                : "hover:bg-indigo-600"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
