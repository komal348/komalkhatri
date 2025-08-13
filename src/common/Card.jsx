export default function Card({ id, question, creator, tags, createDate }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition-shadow duration-300 max-w-md">
      <h2 className="text-xl font-bold text-gray-800 mb-3">{question}</h2>
      
      <a
        href={`/questions/${id}`}
        className="text-blue-500 hover:underline"
      >
        View Question
      </a>

      <p className="text-sm text-gray-500 mb-2">
        Asked by <strong className="text-gray-700">{creator}</strong> on{" "}
        {new Date(createDate).toLocaleDateString()}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-400">
        <strong>Date:</strong> {createDate}
      </p>
    </div>
  );
}
