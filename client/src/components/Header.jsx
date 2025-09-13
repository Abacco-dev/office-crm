function Header() {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4">
      <h1 className="text-xl font-bold text-gray-800">Office Maintenance CRM</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Welcome, Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="user avatar"
          className="w-10 h-10 rounded-full border"
        />
      </div>
    </header>
  );
}

export default Header;
