const Members = () => {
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

      <main className="p-5">
        <h1 className="text-4xl text-center font-bold">Members</h1>
        <table cellPadding={20} className="bg-slate-200 text-center m-auto mt-5">
          <thead className="border-black border-2">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="border-2 border-black">
            <tr>
              <td>John Doe</td>
              <td>john.doe@example.com</td>
              <td>Active</td>
              <td>
                <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-md">
                  Edit
                </button>
                <button className="bg-red-500 text-white font-bold py-2 px-4 rounded-md ml-2">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </main>
    </>
  );
};

export default Members;
