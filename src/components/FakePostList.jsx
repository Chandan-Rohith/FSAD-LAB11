import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {

  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [userId, setUserId] = useState("");

  const fetchPosts = () => {

    axios.get("https://dummyjson.com/posts")
      .then((response) => {

        setPosts(response.data.posts);
        setFilteredPosts(response.data.posts);

      })
      .catch((error) => {

        console.log("Error fetching posts");

      });

  };

  useEffect(() => {

    fetchPosts();

  }, []);

  const filterPosts = (e) => {

    const value = e.target.value;
    setUserId(value);

    if (value === "") {
      setFilteredPosts(posts);
    } else {

      const filtered = posts.filter(
        (post) => post.userId === parseInt(value)
      );

      setFilteredPosts(filtered);
    }

  };

  return (
    <div>

      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>Refresh</button>

      <br /><br />

      <select onChange={filterPosts} value={userId}>
        <option value="">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <br /><br />

      {filteredPosts.map((post) => (

        <div key={post.id}>

          <h4>{post.title}</h4>

          <p>{post.body}</p>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default FakePostList;
