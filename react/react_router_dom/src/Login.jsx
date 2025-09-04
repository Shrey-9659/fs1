import { useState } from "react";
import "./FeedbackForm.css";
import { useNavigate } from "react-router-dom";
const backendUrl = "http://localhost:8080/"

function FeedbackForm() {
  const navigate = useNavigate()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [match, setMatch] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, password, confirmPassword)
    if(password == confirmPassword){
      setMatch(false)
      fetch(`${backendUrl}api/users/add`, {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({name, email, password, confirmPassword})
      })
      .then(rawData => rawData.json())
      .then(res => {
        
        if(res.status){
          navigate("/")
        }else{
          alert(res.message)
        }
      })
    }else {
      setMatch(true)
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Sign Up Page</h2>

      <label>Name:</label>
      <input
        type="text"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {!name && <span className="error">*Name is required</span>}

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

      <label>Confirm Password:</label>
      <input
        type="password"
        name="confirmPassword"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      {!confirmPassword && (
        <span className="error">*Confirm Password is required</span>
      )}
      {(match) && <span className="error">*Confirm Password is not matching</span>}

      <button type="submit">Log in</button>
    </form>
  );
}

export default FeedbackForm;

//   {errors.name && <span className="error">{errors.name}</span>}

// controlled components
// error handling


3597