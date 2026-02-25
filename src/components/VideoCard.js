
const VideoCard = ({info}) => {

    const {statistics,snippet} = info;

    const {channelTitle,thumbnails,title} = snippet;
  return (
    <div className="p-2 m-8 w-80 shadow-2xl">
      <img className="rounded-lg" alt="thumbnail" src={thumbnails.medium.url}/>
      <ul className="mt-2">
        <li className="text-sm">{title}</li>
        <li className="font-bold">{channelTitle}</li>
        <li>{statistics.viewCount} views</li>
      </ul>
    </div>
  )
}

export default VideoCard;
