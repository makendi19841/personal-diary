import React from "react";
import Form from "./Form";

const AddEntryButton = ({onSave, entries}) => {
  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <button
        className="btn bg-blue-400 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        Add New Entry
      </button>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          {/* <h3 className="font-bold text-lg">Hello!</h3> */}
          <Form onSave={onSave} entries={entries} />
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AddEntryButton;
