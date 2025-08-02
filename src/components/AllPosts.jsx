import React, { useEffect, useState, useCallback } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Card,
  Grid,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Search = () => {
  const [keyword, setKeyword] = useState("");
  const [post, setPost] = useState([]);
  const navigate = useNavigate();

  const fetchPosts = useCallback(async (kw = "") => {
    try {
      const url = kw.trim()
        ? `http://localhost:8080/jobposts/keyword/${kw}`
        : `http://localhost:8080/jobposts`;
      const response = await axios.get(url);
      setPost(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSearch = () => {
    fetchPosts(keyword);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:8080/jobpost/${id}`);
      setPost(prev => prev.filter(p => p.postId !== id));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const handleEdit = (id) => {
    navigate("/edit", { state: { id } });
  };

  return (
    <>
      <Grid container spacing={2} sx={{ margin: "2%" }}>
        <Grid item xs={12}>
          <TextField
            label="Search by keyword"
            variant="outlined"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            sx={{ marginRight: "1rem", width: "300px" }}
          />
          <Button variant="contained" onClick={handleSearch}>Search</Button>
        </Grid>

        {post.length === 0 ? (
          <Grid item xs={12}>
            <Typography variant="h6" sx={{ margin: "2%" }}>
              No posts found.
            </Typography>
          </Grid>
        ) : (
          post.map((p) => (
            <Grid key={p.postId} item xs={12} md={6} lg={4}>
              <Card sx={{ padding: "3%", width: "84%", backgroundColor: "#E6F2FF" }}>
                <Typography variant="h5" sx={{ fontWeight: "600", fontFamily: "sans-serif" }}>
                  {p.postProfile}
                </Typography>
                <Typography sx={{ color: "#585858", marginTop: "2%", fontFamily: "cursive" }}>
                  Description: {p.postDesc}
                </Typography>
                <Typography variant="h6" sx={{ fontFamily: "unset", marginTop: "1rem" }}>
                  Experience: {p.reqExperience} years
                </Typography>
                <Typography sx={{ fontFamily: "serif" }} gutterBottom>
                  Skills:
                </Typography>
                {p.postTechStack && p.postTechStack.map((s, i) => (
                  <Typography key={i}>
                    • {s}
                  </Typography>
                ))}
                <div style={{ marginTop: "1rem" }}>
                  <DeleteIcon
                    onClick={() => handleDelete(p.postId)}
                    sx={{ cursor: "pointer", color: "red", marginRight: "1rem" }}
                  />
                  <EditIcon
                    onClick={() => handleEdit(p.postId)}
                    sx={{ cursor: "pointer", color: "blue" }}
                  />
                </div>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </>
  );
};

export default Search;
