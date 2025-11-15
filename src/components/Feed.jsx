const Feed = () => {
  return (
    <>
      <div className="container flex flex-col gap-5">

        <div id="post" className="bg-white shadow rounded-xl p-2">
          <div id="post-head">
            <h1 className="font-bold text-lg">Raju Nagpurwala</h1>
          </div>
          <div id="post-main">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
              commodi, porro amet qui quasi nobis placeat fuga eveniet soluta
              facilis voluptatem iure aperiam, quia velit alias, praesentium
              autem incidunt reiciendis!
            </p>
          </div>
          <div
            id="post-footer"
            className="flex justify-evenly border-t-2 border-slate-500 my-2 p-1"
          >
            <button>like</button>
            <button>share</button>
            <button>comment</button>
            <p>views count</p>
            <p>comments count</p>
          </div>
        </div>

        <div id="post" className="bg-white shadow rounded-xl p-2">
          <div id="post-head">
            <h1 className="font-bold text-lg">Raju Nagpurwala</h1>
          </div>
          <div id="post-main">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
              commodi, porro amet qui quasi nobis placeat fuga eveniet soluta
              facilis voluptatem iure aperiam, quia velit alias, praesentium
              autem incidunt reiciendis!
            </p>
          </div>
          <div
            id="post-footer"
            className="flex justify-evenly border-t-2 border-slate-500 my-2 p-1"
          >
            <button>like</button>
            <button>share</button>
            <button>comment</button>
            <p>views count</p>
            <p>comments count</p>
          </div>
        </div>
        
      </div>
    </>
  );
};

export default Feed;