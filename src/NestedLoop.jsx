import NestedCollege from "./NestedCollege";

function NestedLoop() {
  const collegeData = [
    {
      name: "JIS College",
      city: "kalyani",
      website: "https://www.jiscollege.ac.in/",
      student: [
        { name: "Monika Kumari", age: "23", email: "monikapratima7870@gmail.com" },
        { name: "john Kumar", age: "29", email: "john7870@gmail.com" },
        { name: "arri Kumar", age: "28", email: "arri123@gmail.com" },
      ],
    },
    {
      name: "NIT Agarpara",
      website: "https://www.jiscollege.ac.in/",
      student: [
        { name: "Monika Kumari", age: "23", email: "monikapratima7870@gmail.com" },
        { name: "john Kumar", age: "29", email: "john7870@gmail.com" },
        { name: "arri Kumar", age: "28", email: "arri123@gmail.com" },
      ],
    },
  ];

  return (
    <div>
      <h1>Hello buddy we will study Nested Loop</h1>

      {collegeData.map((college, index) => (
        <NestedCollege key={index} college={college} />
      ))}
    </div>
  );
}

export default NestedLoop;
