import React, { useState } from "react";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const initial = {
  postId: "",
  postProfile: "",
  reqExperience: 0,
  postTechStack: [],
  postDesc: "",
};

const Create = () => {
  const skillSet = [
    { name: "Javascript" },
    { name: "Java" },
    { name: "Python" },
    { name: "Django" },
    { name: "Rust" },
  ];

  const navigate = useNavigate();
  const [form, setForm] = useState(initial);

  const { postId, postProfile, reqExperience, postDesc, postTechStack } = form;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!postId || !postProfile || !reqExperience || !postDesc || postTechStack.length === 0) {
      alert("Please fill in all fields and select at least one skill.");
      return;
    }

    axios
      .post("http://localhost:8080/posts", form)
      .then((resp) => {
        console.log("Job post created:", resp.data);
        navigate("/"); // Redirect to home after success
      })
      .catch((error) => {
        console.error("Error creating job post:", error);
        alert("Failed to create job post. Please try again.");
      });
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;

    setForm((prevForm) => {
      const updatedTechStack = checked
        ? [...prevForm.postTechStack, value]
        : prevForm.postTechStack.filter((skill) => skill !== value);
      return { ...prevForm, postTechStack: updatedTechStack };
    });
  };

  return (
    <Paper sx={{ padding: "1%" }} elevation={0}>
      <Typography sx={{ margin: "3% auto" }} align="center" variant="h5">
        Create New Post
      </Typography>

      <form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <TextField
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            onChange={(e) => setForm({ ...form, postId: e.target.value })}
            label="Enter your Post ID"
            variant="outlined"
            value={postId}
            required
          />

          <TextField
            type="text"
            sx={{ width: "50%", margin: "2% auto" }}
            onChange={(e) =>
              setForm({ ...form, postProfile: e.target.value })
            }
            label="Job Profile"
            variant="outlined"
            value={postProfile}
            required
          />

          <TextField
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            onChange={(e) =>
              setForm({ ...form, reqExperience: e.target.value })
            }
            label="Years of Experience"
            variant="outlined"
            value={reqExperience}
            required
          />

          <TextField
            type="text"
            sx={{ width: "50%", margin: "2% auto" }}
            multiline
            rows={4}
            onChange={(e) => setForm({ ...form, postDesc: e.target.value })}
            label="Job Description"
            variant="outlined"
            value={postDesc}
            required
          />

          <Box sx={{ margin: "1% auto" }}>
            <Typography variant="h6" gutterBottom>
              Select Required Skills
            </Typography>
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {skillSet.map(({ name }, index) => (
                <li key={index}>
                  <label>
                    <input
                      type="checkbox"
                      name={name}
                      value={name}
                      onChange={handleChange}
                      checked={postTechStack.includes(name)}
                      style={{ marginRight: "8px" }}
                    />
                    {name}
                  </label>
                </li>
              ))}
            </ul>
          </Box>

          {postTechStack.length > 0 && (
            <Box sx={{ width: "50%", margin: "1% auto" }}>
              <Typography variant="subtitle2">Selected Skills:</Typography>
              <Typography variant="body2">
                {postTechStack.join(", ")}
              </Typography>
            </Box>
          )}

          <Button
            sx={{ width: "50%", margin: "2% auto" }}
            variant="contained"
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Create;

