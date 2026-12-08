import { useRef } from "react";
import useStore from "../store";
import QuotationStyle from "./QuotationStyle";

const ClientInfo = ({ handleToggle }) => {
  const store = useStore((state) => state);
  const dateInputRef = useRef(null);
  // Insert 4 spaces on Tab instead of moving focus out of the textarea
  const handleTabKey = (event) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const textarea = event.target;
    const { selectionStart, selectionEnd, value } = textarea;
    const newValue =
      value.slice(0, selectionStart) + "    " + value.slice(selectionEnd);
    store.handleClientInfoChange({
      target: { name: textarea.name, value: newValue },
    });
    requestAnimationFrame(() => {
      textarea.selectionStart = textarea.selectionEnd = selectionStart + 4;
    });
  };
  return (
    <>
      <section className="flex flex-col gap-3 mb-4" id="heading">
        <h3 className="text-xl font-medium">Create New Quotation</h3>
        <h2 className="text-3xl font-medium">
          Quotation{" "}
          <span
            className="relative text-[#1453ff] cursor-pointer"
            onClick={() => dateInputRef.current?.showPicker()}
          >
            #{store.clientInfo.date}
            <input
              ref={dateInputRef}
              className="absolute left-0 bottom-0 w-0 h-0 opacity-0"
              name="date"
              type="date"
              tabIndex={-1}
              value={store.clientInfo.date}
              onChange={(event) => store.handleClientInfoChange(event)}
            />
          </span>
        </h2>
      </section>
      <section className="flex flex-col mb-4" id="client-details">
        <h3 className="text-xl font-medium mb-2">Details</h3>
        <label className="font-normal" htmlFor="name">
          Client Details
        </label>
        <textarea
          className="text-sm mt-1 p-3 w-full rounded-xl bg-gray-100 focus:outline-none ring-2 ring-transparent focus:ring-blue-600 overflow-y-auto"
          id="name"
          name="name"
          rows={5}
          value={store.clientInfo.name}
          onChange={(event) => store.handleClientInfoChange(event)}
          onKeyDown={handleTabKey}
          placeholder="John Doe&#10;123 Main Street,&#10;Anytown,&#10;India"
          required
        />
        <label className="mt-2 font-normal" htmlFor="subject">
          Subject (optional)
        </label>
        <textarea
          className="text-sm mt-1 p-3 w-full rounded-xl bg-gray-100 focus:outline-none ring-2 ring-transparent focus:ring-blue-600 overflow-y-auto"
          id="subject"
          name="subject"
          rows={2}
          value={store.clientInfo.subject ?? ""}
          onChange={(event) => store.handleClientInfoChange(event)}
        />
        <QuotationStyle handleToggle={handleToggle} />
      </section>
    </>
  );
};

export default ClientInfo;
