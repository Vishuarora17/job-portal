import React, { useEffect, useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const initial = {
  postId: "",
  postProfile: "",
  reqExperience: 0,
  postTechStack: [],
  postDesc: "",
};

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const postIdFromState = location.state?.id;

  useEffect(() => {
    if (postIdFromState) {
      axios.get(`http://localhost:8080/jobpost/${postIdFromState}`)
        .then((response) => setForm(response.data))
        .catch((error) => console.error("Error fetching job post:", error));
    }
  }, [postIdFromState]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:8080/posts/${form.postId}`, form);
      navigate("/"); // Redirect to list
    } catch (error) {
      console.error("Failed to update job post", error);
    }
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setForm((prevForm) => {
      const updatedTechStack = checked
        ? [...prevForm.postTechStack, value]
        : prevForm.postTechStack.filter((skill) => skill !== value);
      return { ...prevForm, postTechStack: updatedTechStack };
    });
  };

  const skillSet = ["Javascript", "Java", "Python", "Django", "Rust"];

  return (
    <Paper sx={{ padding: "1%" }} elevation={0}>
      <Typography sx={{ margin: "3% auto" }} align="center" variant="h5">
        Edit Post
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
            disabled
            label="Post ID"
            variant="outlined"
            value={form.postId}
          />
          <TextField
            type="text"
            sx={{ width: "50%", margin: "2% auto" }}
            required
            onChange={(e) => setForm({ ...form, postProfile: e.target.value })}
            label="Job Profile"
            variant="outlined"
            value={form.postProfile}
          />
          <TextField
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            required
            onChange={(e) =>
              setForm({ ...form, reqExperience: e.target.value })
            }
            label="Years of Experience"
            variant="outlined"
            value={form.reqExperience}
          />
          <TextField
            type="text"
            sx={{ width: "50%", margin: "2% auto" }}
            required
            multiline
            rows={4}
            onChange={(e) => setForm({ ...form, postDesc: e.target.value })}
            label="Job Description"
            variant="outlined"
            value={form.postDesc}
          />

          <Box sx={{ margin: "1% auto" }}>
            <Typography variant="h6">Required Skills</Typography>
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {skillSet.map((name, index) => (
                <li key={index}>
                  <input
                    type="checkbox"
                    id={`custom-checkbox-${index}`}
                    name={name}
                    value={name}
                    onChange={handleCheckboxChange}
                    checked={form.postTechStack.includes(name)}
                  />
                  <label htmlFor={`custom-checkbox-${index}`}>{name}</label>
                </li>
              ))}
            </ul>
          </Box>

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

export default Edit;
