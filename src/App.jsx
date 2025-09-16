import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

function App() {
  const [principle, setPrinciple] = useState("");
  const [rate, setRate] = useState("");
  const [year, setYear] = useState("");
  const [interest, setInterest] = useState("");

  const [isPricivalid, setPrinValid] = useState(true);
  const [isRatevalid, setRateValid] = useState(true);
  const [isYearvalid, setYearValid] = useState(true);

  console.log(isPricivalid, isRatevalid, isYearvalid, principle, rate, year);
  const validate = (e) => {
    const input_field = e.target.name;
    const input_value = e.target.value;
    console.log(input_field, input_value);
    if (!!input_value.match(/^[0-9]*$/)) {
      console.log("valid input");
      if (input_field === "principle_amount") {
        setPrinValid(true);
        setPrinciple(input_value);
      } else if (input_field === "rate_of_interest") {
        setRateValid(true);
        setRate(input_value);
      } else {
        setYearValid(true);
        setYear(input_value);
      }
    } else {
      console.log("invalid");
      if (input_field === "principle_amount") {
        setPrinValid(false);
        setPrinciple(input_value);
      } else if (input_field === "rate_of_interest") {
        setRateValid(false);
        setRate(input_value);
      } else {
        setYearValid(false);
        setYear(input_value);
      }
    }
  };
  const handleCalculate = (e) => {
    e.preventDefault();
    const SI = (principle * rate * year) / 100;
    setInterest(SI);
  };
  const handleReset = () => {
    setPrinciple("");
    setRate("");
    setYear("");
    setInterest("");
    setPrinValid(true);
    setRateValid(true);
    setYearValid(true);
  };
  return (
    <>
      <div
        style={{ backgroundColor: "black", height: "100vh" }}
        className="d-flex justify-content-center align-items-center"
      >
        <div
          style={{ backgroundColor: "white", width: "500px" }}
          className="rounded p-5 "
        >
          <h2>Simple Interest</h2>
          <p>Calculate your Simple Interest Easily</p>
          <div
            style={{ height: "150px", backgroundColor: "orange" }}
            className="d-flex flex-column justify-content-center align-items-center rounded"
          >
            <h2 className="fw-bold">&#8377; {interest}</h2>
            <p className="fw-bold">Total simple Interest</p>
          </div>
          <form action="" className="mt-4" onSubmit={handleCalculate}>
            <div>
              <TextField
                id="outlined-basic"
                label="Principle"
                variant="outlined"
                className="mt-3 w-100"
                name="principle_amount"
                onChange={(e) => validate(e)}
                value={principle}
              />
              {!isPricivalid && (
                <p style={{ color: "red", fontSize: "10px" }}>Invalid input</p>
              )}
            </div>
            <div>
              <TextField
                id="outlined-basic"
                label="Rate of Interest"
                variant="outlined"
                className="mt-3 w-100"
                name="rate_of_interest"
                onChange={(e) => validate(e)}
                value={rate}
              />
              {!isRatevalid && (
                <p style={{ color: "red", fontSize: "10px" }}>Invalid input</p>
              )}
            </div>
            <div>
              <TextField
                id="outlined-basic"
                label="No: Years"
                variant="outlined"
                className="mt-3 w-100"
                name="no_years"
                onChange={(e) => validate(e)}
                value={year}
              />
              {!isYearvalid && (
                <p style={{ color: "red", fontSize: "10px" }}>Invalid input</p>
              )}
            </div>
            <div className="mt-4 d-flex justify-content-around gap-4">
              <Button
                variant="contained"
                color="success"
                className="w-100 p-2"
                disabled={!isPricivalid || !isRatevalid || !isYearvalid}
                type="submit"
              >
                Calculate
              </Button>
              <Button
                variant="outlined"
                color="primary"
                className="w-100 p-2"
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
