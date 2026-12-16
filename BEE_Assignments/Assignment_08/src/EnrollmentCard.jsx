// Reusable component - receives data through props
function EnrollmentCard({ name, rollNo, course, onRemove }) {
  return (
    <div className="card">
      <div>
        <h3>{name}</h3>
        <p>Roll No: {rollNo} | Course: {course}</p>
      </div>
      <button className="small grey" onClick={onRemove}>Remove</button>
    </div>
  );
}

export default EnrollmentCard;
