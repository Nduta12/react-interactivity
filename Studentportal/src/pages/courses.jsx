function Courses() {
  const courseList = [
    {
      name: "Mathematics",
      description: "Build a strong foundation in algebra, calculus, and problem solving.",
    },
    {
      name: "Computer Science",
      description: "Learn programming fundamentals, web development, and software design.",
    },
    {
      name: "Biology",
      description: "Explore life science, ecosystems, and modern biology concepts.",
    },
    {
      name: "Business Studies",
      description: "Develop skills in management, finance, and entrepreneurship.",
    },
    {
      name: "English Literature",
      description: "Study reading, writing, and critical analysis of texts.",
    },
  ];

  return (
    <div className="page courses-page">
      <div className="courses-card">
        <h1>Available Courses</h1>
        <p>Choose the course that best fits your goals.</p>

        <div className="courses-grid">
          {courseList.map((course) => (
            <div key={course.name} className="course-item">
              <h2>{course.name}</h2>
              <p>{course.description}</p>
              <button type="button">Select Course</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;

