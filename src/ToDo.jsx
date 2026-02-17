function ToDo(){

  function callFun() {
    alert("Button clicked!");
  }

  return(
    <div>
     
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl38bpKQsm8i0T56qiOeU-KIVSofI3aToxNg&s" alt="cake"/>
      <ul>
        <li>Khush raho</li>
        <li>Padhai karo</li>
        <li>Khud pe dhyaan do</li>
      </ul>

      <button onClick={callFun}>Click Me</button>
    </div>
  );
}

export default ToDo;
