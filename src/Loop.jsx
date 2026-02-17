function Loop() {
  const userName = "Monika singh";
  const userName2 = " Soon eligible for 7 lpa";
  const userName3 = ["Monika", "peter", "brue"];
  const userData = [
    {
      name: "Monika",
      age: "23",
      email: "monikapratima7870@gmail.com",
      id: 1,
    },
    {
      name: "peter",
      age: "23",
      email: "peterParkar7870@gmail.com",
      id: 2,
    },
    {
      name: "joe",
      age: "24",
      email: "joe7870@gmail.com",
      id: 3,
    },
  ];

  return (
    <div>
      <h1> Loop in JSX with map Function</h1>
      <h2>Dummy Data</h2>
      <table border="1">
        <thead>
          <tr>
            <td>Id</td>
            <td>name</td>
            <td>Age</td>
            <td>Email</td>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>

              <td>{user.name}</td>
              <td>{user.age}</td>

              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table border="1">
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Monika</td>
            <td>monikapratima7870</td>
            <td>23</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default Loop;
