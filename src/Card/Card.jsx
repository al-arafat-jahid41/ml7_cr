const Card = ({ issue, data, setData }) => {
  const handleClick = () => {
    const clickedData = data.find((elem) => issue.trackId == elem.trackId);
    if (clickedData.status == "Pending") {
      clickedData.status = "Submitted";
    } else if (clickedData.status == "Submitted") {
      clickedData.status = "Reviewed";
    }
    const unClickableData = data.filter(
      (elem) => issue.trackId !== elem.trackId,
    );
    console.log(clickedData, unClickableData);
    setData([...unClickableData, clickedData]);
  };
  return (
    <>
      <div
        key={issue.trackId}
        className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
        onClick={handleClick}
      >
        {/* Top Section */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-purple-600">
            #{issue.trackId}
          </span>

          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              issue.status === "Pending"
                ? "bg-gray-100 text-gray-700"
                : issue.status === "Submitted"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
            }`}
          >
            {issue.status}
          </span>
        </div>

        {/* User Information */}
        <div className="flex items-center gap-3 mb-4">
          <img
            src={issue.userImg}
            alt={issue.requestedBy}
            className="w-10 h-10 rounded-full object-cover"
          />

          <div>
            <h4 className="font-semibold text-gray-800">{issue.requestedBy}</h4>

            <p className="text-xs text-gray-500">
              Assigned to: {issue.assignedTo}
            </p>
          </div>
        </div>

        {/* Issue Information */}
        <h2 className="text-lg font-bold text-gray-800 mb-2">
          {issue.subject}
        </h2>

        <p className="text-sm text-gray-600 mb-4">{issue.description}</p>

        {/* Category & Priority */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium">
            {issue.category}
          </span>

          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              issue.priority === "High"
                ? "text-orange-700 bg-orange-100"
                : issue.priority === "Medium"
                  ? "text-yellow-700 bg-yellow-100"
                  : "text-green-700 bg-green-100"
            }`}
          >
            {issue.priority}
          </span>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">Created: {issue.createdAt}</p>

          <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition">
            View Details
          </button>
        </div>
      </div>
    </>
  );
};

export default Card;
