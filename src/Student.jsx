const Student = ({student}) => {
  return (
    <div>
      {
      student.map((student) => (
        <ul key={student.email}>
          <h4>{student.name}</h4>
        </ul>
      ))}
    </div>
  );
};
export default Student;
