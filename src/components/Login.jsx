import axios from "axios";
import { useState } from "react";
import { BASE_URL, LOGIN, SIGNUP } from "../utils/constants";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../store/slice/userSlice";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState(18);
  const [gender, setGender] = useState("Male");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const result = await axios.post(
        BASE_URL + LOGIN,
        {
          emailId: emailId,
          password: password,
        },
        { withCredentials: true },
      );

      if (result.status === 200) {
        dispatch(addUser(result.data.data));
        navigate("/");
      }
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  const handleSignUp = async () => {
    try {
      const result = await axios.post(
        BASE_URL + SIGNUP,
        {
          firstName: firstName,
          lastName: lastName,
          emailId: emailId,
          password: password,
          age: age,
          gender: gender,
        },
        { withCredentials: true },
      );

      if (result.status === 200) {
        dispatch(addUser(result.data.data));
        navigate("/profile");
      }
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="flex justify-center my-7">
      <div className="card bg-base-300 w-96 shadow-xl">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="card-body">
            <h2 className="card-title justify-center">
              {isLoginForm ? "Login" : "Sign Up"}
            </h2>
            <div>
              {!isLoginForm && (
                <>
                  <label className="form-control w-full max-w-xs my-2">
                    <div className="label">
                      <span className="label-text">First Name</span>
                    </div>
                    <input
                      type="text"
                      value={firstName}
                      className="input input-bordered w-full max-w-xs outline-0"
                      onChange={(e) => setFirstName(e.target.value)}
                      autoComplete="off"
                    />
                  </label>
                  <label className="form-control w-full max-w-xs my-2">
                    <div className="label">
                      <span className="label-text">Last Name</span>
                    </div>
                    <input
                      type="text"
                      value={lastName}
                      className="input input-bordered w-full max-w-xs outline-0"
                      onChange={(e) => setLastName(e.target.value)}
                      autoComplete="off"
                    />
                  </label>
                </>
              )}
              <label className="form-control w-full max-w-xs my-2">
                <div className="label">
                  <span className="label-text">Email ID:</span>
                </div>
                <input
                  type="text"
                  value={emailId}
                  className="input input-bordered w-full max-w-xs outline-0"
                  onChange={(e) => setEmailId(e.target.value)}
                  autoComplete="off"
                />
              </label>
              <label className="form-control w-full max-w-xs my-2">
                <div className="label">
                  <span className="label-text">Password</span>
                </div>
                <input
                  type="password"
                  value={password}
                  className="input input-bordered w-full max-w-xs outline-0"
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="off"
                />
              </label>
              {!isLoginForm && (
                <>
                  <label className="form-control w-full max-w-xs my-2">
                    <div className="label">
                      <span className="label-text">Age</span>
                    </div>
                    <input
                      type="number"
                      value={age}
                      className="input input-bordered w-full max-w-xs outline-0"
                      onChange={(e) => setAge(e.target.value)}
                      autoComplete="off"
                    />
                  </label>
                  <label className="form-control w-full max-w-xs my-2">
                    <div className="label">
                      <span className="label-text">Gender:</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex gap-2">
                        <span className="label-text">Male</span>
                        <input
                          type="radio"
                          name="gender"
                          value={"Male"}
                          className="radio radio-secondary"
                          onChange={(e) => {
                            setGender(e.target.value);
                          }}
                          checked={gender === "Male"}
                        />
                      </div>
                      <div className="flex gap-2">
                        <span className="label-text">Female</span>
                        <input
                          type="radio"
                          name="gender"
                          value={"Female"}
                          className="radio radio-secondary"
                          onChange={(e) => {
                            setGender(e.target.value);
                          }}
                          checked={gender === "Female"}
                        />
                      </div>
                    </div>
                  </label>
                </>
              )}
            </div>
            <p className="text-red-500">{error}</p>
            <div className="card-actions justify-center m-2">
              <button
                className="btn btn-primary"
                onClick={isLoginForm ? handleLogin : handleSignUp}
                disabled={!emailId || !password}
              >
                {isLoginForm ? "Login" : "Sign Up"}
              </button>
            </div>
            <p
              className="m-auto cursor-pointer py-2"
              onClick={() => setIsLoginForm((value) => !value)}
            >
              {isLoginForm
                ? "New User? Signup Here"
                : "Existing User? Login Here"}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;
