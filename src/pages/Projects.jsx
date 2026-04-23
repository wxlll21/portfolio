function Projects() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>My Projects</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <a
          href="https://github.com/wxlll21/todo-app"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: "white" }}
        >
          <div className="project-card">
            <h3>To-Do App</h3>
            <p>Task management app to create, track, and organize daily tasks.</p>
          </div>
        </a>

        <a
          href="https://github.com/wxlll21/quiz-app"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: "white" }}
        >
          <div className="project-card">
            <h3>Quiz App</h3>
            <p>Interactive quiz application with scoring and dynamic questions.</p>
          </div>
        </a>

        <a
          href="https://github.com/wxlll21/exercise-tracker-react-native"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: "white" }}
        >
          <div className="project-card">
            <h3>Exercise Tracker (React Native)</h3>
            <p>Mobile app to track workouts, exercises, and fitness progress.</p>
          </div>
        </a>
      </div>
    </div>
  );
}

export default Projects;