import axios from "axios";
import { BASE_URL, DEFAULT_PROFILE_PIC, REQUEST_SEND } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../store/slice/feedSlice";

const UserCard = ({ user, enableCta = true }) => {
    const dispatch = useDispatch();

    const handleSendRequest = async (status, userId) => {
    if(!enableCta) return;
    try {
      const response = await axios.post(BASE_URL + REQUEST_SEND + `${status}/${userId}`, {}, {
        withCredentials: true
      });
      if(response.status === 200) {
        dispatch(removeUserFromFeed(userId));
      }
    } catch (error) {
      // Handle error
    }
  };

  return (
    <div className="card bg-black w-96 shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src={user?.photoUrl || DEFAULT_PROFILE_PIC}
          alt="profile photo"
          className="rounded-xl"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{user?.firstName + " " + user?.lastName}</h2>
        <p>{user?.gender + ", " + user?.age}</p>
        <p>{user?.about}</p>
        <div className="card-actions">
          <button className="btn btn-primary" onClick={() => handleSendRequest("ignored", user._id)}>
            Ignore
          </button>
          <button className="btn btn-secondary" onClick={() => handleSendRequest("interested", user._id)}>
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
