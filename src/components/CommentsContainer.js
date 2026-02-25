import { PROFILE_LOGO } from "../utils/constants";

const commentsData = [
  {
    name: "Akhil Kumar",
    text: "This video helped me a lot. Thanks for uploading!",
    replies: [
      {
        name: "TechLearner",
        text: "Glad it helped 😊",
        replies: [],
      },
      {
        name: "Suresh",
        text: "Same here, very useful content.",
        replies: [],
      },
    ],
  },
  {
    name: "Priya Sharma",
    text: "Can you make a video on Redux Toolkit next?",
    replies: [
      {
        name: "Channel Owner",
        text: "Yes! Planning to upload soon.",
        replies: [
          {
            name: "Priya Sharma",
            text: "Waiting for it 🔥",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "Rahul Verma",
    text: "Explanation was super clear and easy to follow.",
    replies: [],
  },
  {
    name: "CodeWithMe",
    text: "Timestamp 4:32 is gold! 💯",
    replies: [
      {
        name: "Anjali",
        text: "Totally agree!",
        replies: [],
      },
      {
        name: "Dev",
        text: "Best part of the video.",
        replies: [
          {
            name: "CodeWithMe",
            text: "Right?? 😄",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "Manoj",
    text: "Audio is slightly low but content is awesome.",
    replies: [],
  },
];

const Comment = ({ data }) => {
  const { name, text } = data;
  return (
    <div className="flex gap-3 w-8/12 p-2 m-1">
      <img
        src={PROFILE_LOGO}
        alt="user"
        className="w-10 h-10 rounded-full"
      />
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-sm text-gray-700">{text}</p>
      </div>
    </div>
  );
};

const CommentsList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index}>
      <Comment data={comment} />
      <div className="pl-6 ml-4 border-l border-gray-300">
        <CommentsList comments={comment.replies} />
      </div>
    </div>
  ));
};

const CommentsContainer = () => {
  return (
    <div className="px-20 py-4 mt-5">
      <div className="font-bold text-2xl mb-4">Comments :</div>
      <CommentsList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;