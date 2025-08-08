import { useState } from "react";

export default function Task() {
  const [data, setData] = useState([]);
  const [inputData, setInputData] = useState({ title: "", time: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputData((inputData) => ({ ...inputData, [name]: value }));
  };

  //multiple [data]
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const updatedState = [...data, inputData];
    setData(updatedState);
    localStorage.setItem("task", JSON.stringify(updatedState));

    let currentTime = new Date();
    let targetTime = new Date(inputData.time);
    let delay = targetTime.getTime() - currentTime.getTime();
    if (delay > 0 && Notification.permission == "granted") {
      setTimeout(() => {
        navigator.serviceWorker.getRegistration().then((reg) => {
          if (reg) {
            reg.showNotification("task", {
              body: inputData.title,
            });
          }
        });
      }, delay);
    }
  };

  return (
    <form>
      <div>
        <label>
          Title:
          <input
            type="text"
            name="title"
            onChange={(e) => handleChange(e)}
            value={data.title}
          />
        </label>
      </div>
      <div>
        <label>
          Time:
          <input
            type="datetime-local"
            name="time"
            onChange={(e) => handleChange(e)}
            value={data.time}
          />
        </label>
      </div>
      <button onClick={handleSubmit}>Submit</button>
    </form>
  );
}
