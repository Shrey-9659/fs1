import { useState } from "react";
import "./FeedbackForm.css";
import { useNavigate } from "react-router-dom";
const backendUrl = "http://localhost:8080/"

function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password)
    fetch(`${backendUrl}users/login`, {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body: JSON.stringify({email, password})
    })
    .then(rawData => rawData.json())
    .then(res => {
        console.log(res)
        if(res.status == false) alert(res.message)
        if(res.status) navigate("/")
    })
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Login Page</h2>

 
      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {!email && <span className="error">*Email is required</span>}

      <label>Password:</label>
      <input
        type="password"
        name="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {!password && <span className="error">*Password is required</span>}

      <button type="submit">Log in</button>
    </form>
  );
}

export default Signup;

//   {errors.name && <span className="error">{errors.name}</span>}

// controlled components
// error handling


3597