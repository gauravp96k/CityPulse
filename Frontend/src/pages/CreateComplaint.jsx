import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function CreateComplaint() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    locationName: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (image) data.append("image", image);

    await api.post("/complaints", data);

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg space-y-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center">Report Issue</h2>

        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="locationName"
          placeholder="Location name (Ex: MG Road, Pune Station)"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}

export default CreateComplaint;
