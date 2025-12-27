import { useEffect, useState } from "react";
import { assets, dummyPostsData } from "./../assets/assets";
import Loading from "./../components/Loading";
import StoriesBar from "./../components/StoriesBar";
import PostCard from "../components/PostCard";
import RecentMessage from "./../components/RecentMessage";

const Feed = () => {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeeds = async () => {
    setFeeds(dummyPostsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchFeeds();
  }, []);

  return !loading ? (
    <div
      className="
        flex items-start justify-center
        gap-6 xl:gap-8
        py-6 sm:py-8 lg:py-10
        px-2 sm:px-4
        h-full overflow-y-auto no-scrollbar
      "
    >
      {/* Feed */}
      <div className="w-full max-w-2xl">
        <StoriesBar />

        <div className="p-3 sm:p-4 space-y-5 sm:space-y-6">
          {feeds.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden xl:block sticky top-6 space-y-6">
        <div className="max-w-xs bg-white text-xs p-4 rounded-md shadow">
          <h3 className="text-slate-800 font-semibold mb-2">
            Sponsored
          </h3>

          <img
            src={assets.sponsored_img}
            className="w-full h-40 object-cover rounded-md mb-2"
            alt=""
          />

          <p className="text-slate-600 font-medium">
            Email Marketing
          </p>

          <p className="text-slate-400 leading-relaxed">
            Heavy Marketing Ho jayega ek barr message dal dena bass!!!
          </p>
        </div>

        <RecentMessage />
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Feed;
