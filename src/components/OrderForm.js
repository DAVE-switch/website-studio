"use client";
import { useState } from "react";
import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";

export default function OrderForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [packageType, setPackageType] = useState("Starter");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      await addDoc(collection(db, "orders"), {
        name,
        email,
        package: packageType,
        paymentStatus: "pending", // update later after Paddle webhook
        createdAt: new Date()
      });
      setSuccess("Order submitted successfully!");
      setName("");
      setEmail("");
      setPackageType("Starter");
    } catch (err) {
      console.error(err);
      setSuccess("Error submitting order.");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Submit Your Order</h2>

      <label className="block mb-2">Full Name</label>
      <input
        type="text"
        className="w-full mb-4 p-2 border rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label className="block mb-2">Email</label>
      <input
        type="email"
        className="w-full mb-4 p-2 border rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label className="block mb-2">Package</label>
      <select
        className="w-full mb-4 p-2 border rounded"
        value={packageType}
        onChange={(e) => setPackageType(e.target.value)}
      >
        <option>Starter</option>
        <option>Standard</option>
        <option>Premium</option>
      </select>

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit Order"}
      </button>

      {success && <p className="mt-4 text-center">{success}</p>}
    </form>
  );
}