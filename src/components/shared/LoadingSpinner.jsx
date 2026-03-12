import React from "react";
import { Loader2 } from "lucide-react";
import "./LoadingSpinner.css";

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <Loader2 className="spinner-icon" />
    </div>
  );
};

export default LoadingSpinner;