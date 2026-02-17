import { useRef } from "react";

function UncontrolledComponents() {

  // refs for second form
  const userRef = useRef(null);
  const passwordRef = useRef(null);

  // ❌ DOM-based uncontrolled component (not recommended, but shown for learning)
  const handleForm = (event) => {
    event.preventDefault();

    const user = document.querySelector("#user").value;
    const password = document.querySelector("#pass").value;

    console.log("DOM Method:", user, password);
  };

  // ✅ useRef-based uncontrolled component (recommended)
  const handleFormRef = (event) => {
    event.preventDefault();

    const user = userRef.current.value;
    const password = passwordRef.current.value;

    console.log("useRef Method:", user, password);
  };

  return (
    <>
      <h1>Uncontrolled Component (DOM Method)</h1>

      <form onSubmit={handleForm}>
        <input
          type="text"
          id="user"
          placeholder="enter user name"
        />
        <br /><br />

        <input
          type="password"
          id="pass"
          placeholder="enter user password"
        />
        <br /><br />

        <button type="submit">submit</button>
      </form>

      <hr />

      <h1>Uncontrolled Component with useRef</h1>

      <form onSubmit={handleFormRef}>
        <input
          type="text"
          ref={userRef}
          placeholder="enter user name"
        />
        <br /><br />

        <input
          type="password"
          ref={passwordRef}
          placeholder="enter user password"
        />
        <br /><br />

        <button type="submit">submit with Ref</button>
      </form>
    </>
  );
}

export default UncontrolledComponents;
