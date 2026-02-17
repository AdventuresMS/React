import { useFormStatus } from "react-dom";

function CustomerForm() {
  const { pending } = useFormStatus();

  return (
    <div>
      <input type="text" placeholder="Enter name" />
      <br /><br />

      <input type="password" placeholder="Enter password" />
      <br /><br />

      <button disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}

function UseFormStatus() {

  const handleSubmit = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    console.log("Form submitted");
  };

  return (
    <div>
      <h1 style={{ fontSize: "50px" }}>
        useFormStatus Hook in React 19
      </h1>

      <form action={handleSubmit}>
        <CustomerForm />
      </form>
    </div>
  );
}

export default UseFormStatus;
