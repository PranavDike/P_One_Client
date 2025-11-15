const Profile = () => {
  return (
    <div className="bg-slate-100">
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

      <div className="container text-center mt-5">
        <p className="text-3xl font-semibold font-sans">Welcome User</p>
        <p>Edit your profile details here.</p>
      </div>

      <main className="grid grid-cols-5 gap-5 p-5">
        <div className="col-span-2 bg-white shadow-lg p-5">
          <h1 className="text-xl font-semibold p-1.5">Basic Information</h1>
          <div className="container flex">
            <form action="post" className="">
              <div className="flex">
                <label htmlFor="full-name" className="p-2">
                  Full Name:{" "}
                </label>
                <input
                  type="text"
                  name="full-name"
                  id="full-name"
                  value={"Pranav Pravin Dike"}
                  className="mt-0 block w-max px-0.5 border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-black"
                  disabled
                />
              </div>
              <div className="flex">
                <label htmlFor="emailId" className="p-2">
                  Email ID:{" "}
                </label>
                <input
                  type="email"
                  name="emailId"
                  id="emailId"
                  value={"pranavdike0@gmail.com"}
                  className="mt-0 block w-max px-0.5 border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-black"
                  disabled
                />
              </div>
              <div className="flex">
                <label htmlFor="mobile" className="p-2">
                  Mobile No:{" "}
                </label>
                <input
                  type="tel"
                  name="mobile"
                  id="mobile"
                  maxLength={10}
                  value={"9876543210"}
                  className="mt-0 block w-max px-0.5 border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-black"
                  
                />
              </div>
              <div className="flex">
                <label htmlFor="DOB" className="p-2">
                  Date of Birth:{" "}
                </label>
                <input
                  type="date"
                  name="DOB"
                  id="DOB"
                  value={29 - 11 - 2001}
                  className="mt-0 block w-max px-0.5 border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-black"
                  disabled
                />
              </div>
              <div className="flex">
                <label htmlFor="gender" className="p-2">
                  Gender:{" "}
                </label>
                <select
                  class="block w-32 mt-0 px-0.5 border-0 border-b-2 border-gray-200 focus:ring-0 focus:border-black"
                  disabled
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </form>
            <div className="w-1/3 m-auto flex flex-col justify-center">
              <img src="/me.jpg" alt="" className="border border-black"/>
              <button className="border border-black p-1.5">Change Photo</button>
            </div>
          </div>
        </div>
        <div className="col-span-3 bg-white shadow-lg p-5">
          <h1 className="text-xl font-semibold p-1.5">
            Additional Information
          </h1>
        </div>
      </main>
    </div>
  );
};

export default Profile;
