import { useState, useEffect } from "react";
import { getProjects } from "./api/api";  // make sure api/api.js exists

function App() {
  const [active, setActive] = useState("Dashboard");
  const [projects, setProjects] = useState([]);

  const menuItems = ["Dashboard", "Projects", "Tasks", "Reports", "Settings"];

  // Fetch projects from Django API
  useEffect(() => {
    if (active === "Projects") {
      getProjects()
        .then((res) => setProjects(res.data))
        .catch((err) => console.error("Error fetching projects:", err));
    }
  }, [active]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          TaskFlow
        </div>
        <nav className="flex-1 p-4">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`block w-full text-left px-4 py-2 rounded mb-2 ${
                active === item
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">👩 Pooja</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">{active}</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            + New
          </button>
        </header>

        {/* Page Content */}
        <section className="p-6 flex-1 overflow-y-auto">
          {active === "Dashboard" && (
            <div className="text-gray-700">
              <h2 className="text-2xl font-bold mb-4">Welcome, Pooja 🎉</h2>
              <p>
                This is your TaskFlow dashboard. Select a section from the left
                menu.
              </p>
            </div>
          )}

          {active === "Projects" && (
            <div className="text-gray-700">
              <h2 className="text-2xl font-bold mb-4">Projects</h2>
              {projects.length > 0 ? (
                <ul className="space-y-2">
                  {projects.map((p) => (
                    <li
                      key={p.id}
                      className="p-4 bg-white shadow rounded hover:bg-blue-50"
                    >
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="text-sm text-gray-500">{p.description}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No projects found.</p>
              )}
            </div>
          )}

          {active === "Tasks" && (
            <div className="text-gray-700">
              <h2 className="text-2xl font-bold mb-4">Tasks</h2>
              <p>Here we will build the Kanban board UI.</p>
            </div>
          )}

          {active === "Reports" && (
            <div className="text-gray-700">
              <h2 className="text-2xl font-bold mb-4">Reports</h2>
              <p>Here we will show analytics and charts.</p>
            </div>
          )}

          {active === "Settings" && (
            <div className="text-gray-700">
              <h2 className="text-2xl font-bold mb-4">Settings</h2>
              <p>Here we will add profile and preferences.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
