const Dashboard = () => {
  return (
    <>
      <nav className="bg-blue-500 p-3">
        <ul className="flex flex-row justify-end gap-6 mx-5 text-white uppercase font-semibold">
          <li>
            <a href="/admin">Dashboard</a>
          </li>
          <li>
            <a href="/members">Members</a>
          </li>
          <li>
            <a href="/profile">Profile</a>
          </li>
        </ul>
      </nav>

      <main className="grid grid-cols-5 p-5 gap-5">
        
        <div className="bg-slate-400 text-white p-3">
          <h1 className="font-bold text-lgw">MENU</h1>
          <ul className="uppercase font-semibold">
            <li>
              <a href="/admin">Dashboard</a>
            </li>
            <li>
              <a href="/members">Members</a>
            </li>
          </ul>
        </div>

        <div className="bg-slate-400 col-span-3 grid grid-cols-3 p-3 gap-2">
          <div className="p-3 bg-white">1</div>
          <div className="p-3 bg-white">2</div>
          <div className="p-3 bg-white">3</div>
          <div className="p-3 bg-white">4</div>
          <div className="p-3 bg-white">5</div>
          <div className="p-3 bg-white">6</div>
        </div>

        <div className="bg-slate-400">messages/reports</div>
      </main>
    </>
  );
};

export default Dashboard;
