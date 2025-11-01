let comment = document.getElementById("comment");
let commentsubmit = document.getElementById("comment-submit");
let commentseeall = document.getElementById("comment-seeall");

commentsubmit.addEventListener("click", (e) => {
  e.preventDefault();
  let commentsbyuser = JSON.parse(localStorage.getItem("usercomment")) || [];

  commentsbyuser.push(comment.value);
  localStorage.setItem("usercomment", JSON.stringify(commentsbyuser));
  // window.location.href = "./comments.html";

  comment.value = "";

});
