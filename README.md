# Component plan

Body starts

    NavBar

    Children routes
        / - feed
        /login - login
        /profile - profile

    footer

Body ends

# Axios
- { withCredentials: true } ---> To explicitly send back the cookie
const result = await axios.post("http://localhost:7777/login", {
        "emailId": emailId,
        "password": password
}, { withCredentials: true });