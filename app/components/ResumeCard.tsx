import React from "react";
import { resumes } from "./../../constants/index";
import { Link } from "react-router";
import ScoreCircle from "./ScoreCircle";

const ResumeCard = ({
  resumes: { id, companyName, jobTitle, feedback, imagePath },
}: {
  resumes: Resume;
}) => {
  return (
    <Link
      to={`/resume/${id}`}
      className="bg-white rounded-2xl p-4 animate-in fade-in duration-1000"
    >
      <div className="grid grid-cols-3 gap-4 mb-4 items-center">
        <div className="flex flex-col gap-2 col-span-2">
          <h2 className="text-black! font-bold wrap-break-words">
            {companyName}
          </h2>
          <p className="text-lg  wrap-break-words text-gray-500">{jobTitle}</p>
        </div>
        <div className="col-span-1 flex justify-end">
          <ScoreCircle score={feedback.overallScore} />
        </div>
        
      </div>
      <div className="gradient-border animate-in fade-in duration-1000">
          <div className="w-full h-full ">
            <img
              className="w-full h-87.5 max-sm:h-50 object-cover object-top"
              src={imagePath}
              alt="Resume"
            />
          </div>
        </div>
    </Link>
  );
};

export default ResumeCard;
