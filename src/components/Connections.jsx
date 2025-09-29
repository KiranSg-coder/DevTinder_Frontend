import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return null;
  if (connections.length === 0)
    return <h1 className="text-center text-xl mt-10">No connections found</h1>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">Your Connections</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {connections.map((connection) => {
          const { firstName, lastName, photoUrl, age, gender, about, _id } = connection;

          return (
            <div
              key={_id}
              className="bg-base-300 shadow-md rounded-lg overflow-hidden transition hover:shadow-lg"
            >
              <img
                src={photoUrl || "https://via.placeholder.com/300"}
                alt={`${firstName} ${lastName}`}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">
                  {firstName} {lastName}
                </h2>
                <p className="text-white-600 text-sm mb-2">
                  {age} years old &middot; {gender}
                </p>
                <p className="text-white-700 text-sm">
                  {about ? about : "No bio available."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;
