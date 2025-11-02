import React from "react";
import { ProgressBar } from "react-bootstrap";

const ProgressChart = () => {
  const data = JSON.parse(localStorage.getItem("fitnessData")) || {
    steps: 0,
    calories: 0,
    workouts: 0,
  };

  return (
    <div className="text-center">
      <h2 className="fw-bold text-success mb-4">Your Progress</h2>
      <div className="chart-card p-4">
        <h5>Steps Goal (10,000)</h5>
        <ProgressBar now={(data.steps / 10000) * 100} className="mb-3" />
        <h5>Calories Goal (1000)</h5>
        <ProgressBar
          variant="danger"
          now={(data.calories / 1000) * 100}
          className="mb-3"
        />
        <h5>Workout Goal (5)</h5>
        <ProgressBar
          variant="info"
          now={(data.workouts / 5) * 100}
          className="mb-3"
        />
      </div>
    </div>
  );
};

export default ProgressChart;
