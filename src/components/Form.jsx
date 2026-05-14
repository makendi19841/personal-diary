import { useActionState, useEffect, useState } from "react";

const Form = ({ onSave, entries }) => {
  /* const [dairies, setDairies] = useState([]);

  
  const saveToLocalStorage = (diary) => {
    
    const lsData = readFromLocalStorage();
    if (lsData) {
      const lsData = readFromLocalStorage();
      lsData.push(diary);
      localStorage.setItem("dairies", JSON.stringify(lsData));
      //update state with new diary
      setDairies((prev) => lsData);
    } else {
      localStorage.setItem("dairies", JSON.stringify([diary]));
      setDairies([diary]);
    }
  }; */

  const submitHandler = async (prevState, formData) => {
    const title = formData.get("title");
    const date = formData.get("date");
    const description = formData.get("description");
    const url = formData.get("url");

    // validate input data
    const validationErrors = validate({ title, date, description, url });
    if (Object.keys(validationErrors).length > 0) {
      return { error: validationErrors, success: false };
    }

    // one entry per day check
    const duplicate = entries.find((entry) => entry.date === date);
    if (duplicate) {
      return  {error: { date: "An entry for this date already exists" }, success: false };
    }

    await sleep(1000); // to simulate network delay

    
    console.log("Form submitted successfully!", {
      title,
      date,
      description,
      url,
    });
    onSave({ title, date, description, url });

    return { error: null, success: true };
  };

  const [state, formAction, isPending] = useActionState(submitHandler, {});
  const [{ title, date, description, url }, setFormData] = useState({
    title: "",
    date: "",
    description: "",
    url: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    ///const data = readFromLocalStorage();
    if (state.success) {
      setFormData({
        title: "",
        date: "",
        description: "",
        url: "",
      });
    }
    //setDairies(data);
  }, [state.success]);

  return (
    <main className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Add New Diary Entry
        </h2>
        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              name="title"
              value={title}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="say something about the day..."
            />
            {state.error?.title && (
              <p className="text-sm text-red-600 mt-1">{state.error?.title}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Date
            </label>
            <input
              name="date"
              value={date}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="YYYY-MM-DD"
            />
            {state.error?.date && (
              <p className="text-sm text-red-600 mt-1">{state.error?.date}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={description}
              onChange={handleChange}
              rows={4}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="describe the event in detail..."
            />
            {state.error?.description && (
              <p className="text-sm text-red-600 mt-1">
                {state.error?.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              URL
            </label>
            <input
              name="url"
              value={url}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="https://example.com"
            />
            {state.error?.url && (
              <p className="text-sm text-red-600 mt-1">{state.error?.url}</p>
            )}
          </div>

          <button
            type="submit"
            className={`w-full py-2 rounded text-white ${
              isPending
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Form;

const validate = ({ title, date, description, url }) => {
  const newErrors = {};
  if (!title.trim()) newErrors.title = "Title is required";
  if (!date.trim()) newErrors.date = "Date is required";
  if (!description.trim()) newErrors.description = "Description is required";
  if (!url.trim()) newErrors.url = "URL is required";
  else if (!/^https?:\/\/\S+$/.test(url)) newErrors.url = "Invalid URL format";
  return newErrors;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
