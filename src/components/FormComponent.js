
import React from 'react';

function FormComponent() {
  return (
    <div className="container mt-4">
      <form method="POST">
        <div className="form-group">
          <label htmlFor="titleName">Title</label>
          <input type="text" className="form-control" id="titleName" placeholder="Enter a title" />
        </div>

        <div className="form-group">
          <label htmlFor="authorName">Author Name</label>
          <input type="text" className="form-control" id="authorName" placeholder="Author name" />
        </div>

        <div className="form-group">
          <label htmlFor="publishDate">Publish Date</label>
          <input type="date" className="form-control" id="publishDate" />
        </div>

        <div className="form-group">
          <label htmlFor="shortDesc">Short Description</label>
          <textarea className="form-control" id="shortDesc" rows="3" placeholder="Brief description"></textarea>
        </div>

        <button type="submit" className="btn btn-primary mt-2">Submit</button>
      </form>
    </div>
  );
}

export default FormComponent;


