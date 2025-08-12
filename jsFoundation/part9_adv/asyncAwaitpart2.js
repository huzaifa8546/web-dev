function fetchPostData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Post Data Fetched");
    }, 2000);
  });
}

function fetchCommentData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Comment Data Fetched");
    }, 3000);
  });
}

async function getBlogData() {
  try {
    console.log("fetching user post data.......")
    // const blogData = await fetchPostData()
    const [PostData,CommentData] = await Promise.all([fetchPostData,fetchCommentData])
    console.log("fetching user comment data.......");
    // const coomentData = await fetchCommentData()
    console.log("FETCHING COMEPLETED....");

    console.log("Post data:", PostData);
    console.log("Comment data:", CommentData);
    
  } catch (error) {
    console.log("Error fetching blog data..........", error);
  }
}

getBlogData()
