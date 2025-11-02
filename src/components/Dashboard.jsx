import React, { useEffect, useState } from "react";
import { FaWalking, FaFire, FaDumbbell } from "react-icons/fa";
import { db, auth } from "../firebase";
import { ref, onValue } from "firebase/database";

const Dashboard = () => {
  const [stats, setStats] = useState({ steps: 0, calories: 0, workouts: 0 });

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const dataRef = ref(db, "users/" + user.uid + "/fitnessData");
    onValue(dataRef, (snapshot) => {
      const val = snapshot.val();
      if (val) setStats(val);
    });
  }, []);

  return (
    <div className="text-center">
      <h2 className="mb-4 fw-bold text-success">Today's Summary</h2>
      <div className="row justify-content-center g-4">
        <div className="col-md-4">
          <div className="stats-card">
            <FaWalking className="icon text-success" />
            <h4>{stats.steps} Steps</h4>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card">
            <FaFire className="icon text-danger" />
            <h4>{stats.calories} Calories Burned</h4>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card">
            <FaDumbbell className="icon text-primary" />
            <h4>{stats.workouts} Workouts</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
