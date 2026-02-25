import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  const videoId = searchParams.get("v");

  return (
    <div className="w-full px-4 lg:px-8 ">
      {/* 🔥 Main centered container (YouTube style) */}
      <div className="max-w-[1180px] mx-auto flex gap-6">

        {/* ================= LEFT: VIDEO SECTION ================= */}
        <div className="w-full lg:w-[calc(100%-402px)] min-w-0">

          {/* 🎬 Video Player */}
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black">
            <iframe
              className="w-full h-full"
              src={"https://www.youtube.com/embed/" + videoId}
              title="YouTube video player"
              allowFullScreen
            />
          </div>

          {/* 🧠 Title */}
          <h1 className="mt-2 text-[18px] font-bold leading-snug">
            Aaya Sher - Song Promo | The Paradise | Nani | Anirudh Ravichander | Srikanth
          </h1>

          {/* 👇 Channel + Actions Row */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mt-2">

            {/* Channel */}
            <div className="flex items-center gap-1">
              <img
                className="w-11 h-11 rounded-full"
                src="https://via.placeholder.com/48"
                alt="channel"
              />

              <div className="leading-tight">
                <p className="font-semibold text-[15px]">
                  Saregama Telugu
                </p>
                <p className="text-sm text-gray-500">
                  3.91M subscribers
                </p>
              </div>

              <button className="ml-24 px-4 py-2 rounded-full bg-gray-400 text-black border font-medium hover:bg-gray-700">
                Join
              </button>

              <button className="px-5 py-2 rounded-full bg-gray-400 text-black font-medium hover:bg-gray-700">
                Subscribe
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center bg-gray-100 rounded-full overflow-hidden">
                <button className="px-4 py-2 hover:bg-gray-200">👍</button>
                <div className="w-px h-6 bg-gray-300"></div>
                <span className="px-4 text-sm font-medium">47K</span>
              </div>

              <button className="px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
                🔗 Share
              </button>

              <button className="px-3 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
                ⋯
              </button>
            </div>
          </div>
        </div>
        <LiveChat/>
      </div>
      
      <CommentsContainer />
    </div>
  );
};

export default WatchPage;