import React, { useState } from "react";

function Form() {

  const [value, setValue] = useState("");

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value);
};


  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Lấy giá trị trong ô input</h2>
      {}
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={value}
        onChange={handleChange}
        style={{ padding: "5px", borderRadius: "5px", border: "1px solid gray" }}
      />

      {}
      <p>{value ? value : "Chưa có nội dung"}</p>
    </div>
  );
}

export default Form;
