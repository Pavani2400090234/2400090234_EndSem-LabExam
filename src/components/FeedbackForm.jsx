import React, { useState } from "react";

function FeedbackForm() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const course = e.target.course.value;
    const rating = e.target.rating.value;
    const comments = e.target.comments.value.trim();
    const file = e.target.fileUpload.files[0];

    // Validation
    if (!name || !course || !rating || rating < 1 || rating > 5) {
      alert("Please fill all required fields correctly.");
      return;
    }

    // Form data object
    const formData = {
      name,
      course,
      rating,
      comments,
      file: file ? file.name : "No file uploaded",
    };

    // Log to console
    console.log("Form Submitted:", formData);

    // Show success message
    setSuccess(true);

    // Reset form
    e.target.reset();
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px",
        }}
      >
        <label>Name:</label>
        <input type="text" name="name" />

        <label>Course:</label>
        <select name="course">
          <option value="">Select Course</option>
          <option>Web Development</option>
          <option>Data Science</option>
          <option>AI & ML</option>
        </select>

        <label>Rating (1–5):</label>
        <input type="number" name="rating" min="1" max="5" />

        <label>Comments:</label>
        <textarea name="comments" rows="4"></textarea>

        <label>Upload File (optional):</label>
        <input type="file" name="fileUpload" />

        <button type="submit">Submit</button>
      </form>

      {success && (
        <p style={{ color: "green", fontWeight: "bold", marginTop: "15px" }}>
          ✔ Feedback submitted successfully!
        </p>
      )}
    </>
  );
}

export default FeedbackForm;
