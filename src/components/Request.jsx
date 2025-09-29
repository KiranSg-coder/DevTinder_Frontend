import React, { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addRequests, removeRequest } from "../utils/requestSlice";
import { useDispatch, useSelector } from "react-redux";

function Request() {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async (status, _id) => {
    try {
      const res = axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(_id))
    } catch (err) {
      console.error(err);
    }
  };
  const fetchRequest = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/recevied", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
      console.log(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);
  if (!requests) return null;
  if (requests.length === 0)
    return <h1 className="text-center text-xl mt-10">No requests found</h1>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">Your requests</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {requests.map((request) => {
          const { firstName, lastName, photoUrl, age, gender, about, _id } =
            request.fromUserId;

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

                <div className="flex justify-between mx-20 py-3">
                  <button
                    onClick={() => reviewRequest("rejected", request._id)}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => reviewRequest("accepted", request._id)}
                    className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
                  >
                    Accept
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Request;
