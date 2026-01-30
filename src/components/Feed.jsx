import axios from "axios";
import { BASE_URL, FEED } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../store/slice/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector(store => store.feed);

  const getFeed = async () => {
    if(feed)
      return;
    try {
      const result = await axios.get(BASE_URL + FEED, { withCredentials: true });
      if(result.status === 200) {
        dispatch(addFeed(result.data.data));
      }
    } catch(err) {

    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if(!feed || feed?.length === 0)
    return(
      <h1 className="flex justify-center my-10"> No new users!</h1>
    )

  return (
    <div className="flex justify-center items-center p-3">
      {feed[0] && <UserCard user={feed[0]} />}
    </div>
  )
}

export default Feed