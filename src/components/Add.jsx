import { useState } from "react";

export default function Add(props) {
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({});
  const [inputs, setInputs] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    createdAt: "",
    verified: "",
  });

  const handleChange = (e) => {
    let { id, value } = e.target;
    setInputs((prev) => ({ ...prev, [id]: value }));
    setErrorMessage((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newError = {};

    Object.entries(inputs).forEach(([key, value]) => {
      if (!value.trim()) {
        newError[key] = `${key.toLowerCase()} cannot be empty`;
      }
    });

    if(Object.keys(newError).length > 0){
        setErrorMessage(newError);
        setIsError(true)
        return
    }

    console.log("form submitted");

    setInputs({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        createdAt: "",
        verified: "",
      });
    
  };

  
  return (
    <div className="absolute left-0 top-0 w-full h-full bg-[#000000e1] flex justify-center items-center">
      <div className="addContainer w-125 p-5 flex flex-col border rounded-xl bg-gray-950">
        <div className="addHeading flex justify-between items-center w-full pb-5">
          <h1 className="text-2xl">Add {props.page}</h1>
          <button
            className="cursor-pointer"
            onClick={() => props.setIsClicked(false)}
          >
            X
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap gap-2 justify-between"
        >
          {props.columns &&
            props.columns
              .filter((col) => col.field !== "id" && col.field !== "avatar")
              .map((col) => {
                return (
                  <div className="flex flex-col gap-1" key={col.field}>
                    <label htmlFor="username">{col.headerName}</label>
                    <input
                      id={col.field}
                      value={inputs[col.field]}
                      placeholder={col.headerName}
                      className="border p-2"
                      onChange={handleChange}
                    />
                    {isError && <div className="text-sm text-red-500">{errorMessage[col.field]}</div>}
                  </div>
                );
              })}
          <button className="w-full bg-white text-black mt-5 p-3 cursor-pointer">
            Submit
          </button>
        </form>
        {console.log(errorMessage)}
      </div>
    </div>
  );
}
