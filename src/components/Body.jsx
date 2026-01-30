import { Outlet, useNavigate } from "react-router-dom"
import NavBar from "./NavBar"
import Footer from "./Footer"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { BASE_URL, PROFILE_VIEW } from "../utils/constants"
import { addUser } from "../store/slice/userSlice"

const Body = () => {
  const user = useSelector(store => store.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fetchProfile = async () => {
    if (user)
      return;
    try {
      const result = await axios.get(BASE_URL + PROFILE_VIEW, {
        withCredentials: true
      });
      if (result.status === 200) {
        dispatch(addUser(result.data));
      }
    } catch (error) {
      // Prevents unuthorised access to random routes
      if (error.status === 401) {
        navigate("/login");
      }
    }

  };

  // Fetch user if token is valid, otherwise redirect to login
  // This also prevents user in store getting cleared while browser refresh
  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  )
}

export default Body