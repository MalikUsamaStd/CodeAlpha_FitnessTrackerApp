import React, { useState } from "react";
import { db, auth } from "../firebase";
import { ref, set } from "firebase/database";

const AddActivity = () => {
  const [data, setData] = useState({ steps: "", calories: "", workouts: "" });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) {
      alert("Please login to save your data!");
      return;
    }

    const userRef = ref(db, "users/" + user.uid + "/fitnessData");
    await set(userRef, data);
    alert("Activity Saved Successfully!");
    setData({ steps: "", calories: "", workouts: "" });
  };

  return (
    <div className="text-center">
      <h2 className="fw-bold text-success mb-4">Log Your Activity</h2>
      <form onSubmit={handleSubmit} className="form-container mx-auto">
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Steps"
          name="steps"
          value={data.steps}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Calories Burned"
          name="calories"
          value={data.calories}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Workouts"
          name="workouts"
          value={data.workouts}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn btn-success custom-btn w-100">
          Save Activity
        </button>
      </form>
    </div>
  );
};

export default AddActivity;
