import Navbar from "../components/Navbar";
import Feed from "../components/Feed";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="bg-slate-400">
      <Navbar />
      <div className="grid grid-cols-3 gap-x-20 p-5">
        <div className="flex flex-col gap-3">
          <div className="flex">
            <img src="/profile.png" alt="" className="rounded-full w-1/12" />
            <h1 className="text-white p-1 text-lg font-semibold">
              Pranav Dike
            </h1>
          </div>
          <div className="flex">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6 w-1/12 self-center"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
              />
            </svg>

            <h1 className="text-white p-1 text-lg font-semibold">Messages</h1>
          </div>
          <div className="flex">
            <img src="/profile.png" alt="" className="rounded-full w-1/12" />
            <h1 className="text-white p-1 text-lg font-semibold">Contacts</h1>
          </div>
          <div className="flex">
            <img src="/profile.png" alt="" className="rounded-full w-1/12" />
            <h1 className="text-white p-1 text-lg font-semibold">Saved</h1>
          </div>
          <div className="flex">
            <img src="/profile.png" alt="" className="rounded-full w-1/12" />
            <h1 className="text-white p-1 text-lg font-semibold">Settings</h1>
          </div>
        </div>
        <Feed />
        <div>
          <div className="p-3">
            <h1 className="text-xl text-white font-semibold">Contacts</h1>
            <div>
              <p>raj</p>
              <p>aman</p>
              <p>rahul</p>
              <p>raju</p>
              <p>rajesh</p>
            </div>
          </div>
          <hr />
          <div className="p-3">
            <h1 className="text-xl text-white font-semibold">Group Chats</h1>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
