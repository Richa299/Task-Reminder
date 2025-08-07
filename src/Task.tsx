import { useState } from "react";

export default function Task() {
  const [data, setData] = useState({ title: "", time: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((data) => ({ ...data, [name]: value }));
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    localStorage.setItem("task", JSON.stringify(data));
    let time = new Date();
    let nowTime = new Date(data.time);
    let delay = nowTime.getTime() - time.getTime();
    if (delay > 0 && Notification.permission == "granted") {
      setTimeout(() => {
        navigator.serviceWorker.getRegistration().then((reg) => {
          if (reg) {
            reg.showNotification("task", {
              body: data.title,
            });
          }
        });
      }, delay);
    }

    console.log(delay);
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
