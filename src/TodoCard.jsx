function TodoCard({ userId, title, completed }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <p>User ID: {userId}</p>
      <p>Title: {title}</p>
      <p>Completed: {completed ? "Yes" : "No"}</p>
    </div>
  );
}

export default TodoCard;
