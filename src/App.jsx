import { useEffect, useReducer } from "react";
import { fetchPosts } from "./api/postsApi.js";
import { initialState, postsReducer } from "./reducer/postsReducer.js";
import PostList from "./components/PostList.jsx";

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });
      try {
        const posts = await fetchPosts(controller.signal);
        dispatch({ type: "FETCH_SUCCESS", payload: posts });
      } catch (error) {
        if (error.name !== "AbortError") {
          dispatch({ type: "FETCH_ERROR", payload: error.message });
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  function renderContent() {
    if (state.loading) return <p>Loading posts...</p>;
    if (state.error) return <p>Could not load posts: {state.error}</p>;
    if (state.posts.length === 0) return <p>No posts found.</p>;
    return <PostList posts={state.posts} />;
  }

  return (
    <div>
      <h1>Post Dashboard</h1>
      {renderContent()}
    </div>
  );
}

export default App;