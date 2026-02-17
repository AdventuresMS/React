import User from "./User";

function ReuseComponentInLoop() {
  const userData = [
    { name: "Monika", age: "23", email: "monikapratima7870@gmail.com", id: 1 },
    { name: "peter", age: "23", email: "peterParkar7870@gmail.com", id: 2 },
    { name: "joe", age: "24", email: "joe7870@gmail.com", id: 3 },
  ];

  return (
    <div>
      <h1>In this page we will learn how to reuse component in loop</h1>

      {userData.map((user) => (
        <div key={user.id}>
          <User data={user} />
        </div>
      ))}
    </div>
  );
}

export default ReuseComponentInLoop;
