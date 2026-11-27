import React from "react";
import $ from "jquery";
import "select2";
import "select2/dist/css/select2.min.css";

export default function Select2({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
}) {
  const selectRef = React.useRef(null);

  React.useEffect(() => {
    const $select = $(selectRef.current);

    $select.select2({
      width: "100%",
      placeholder,
      allowClear: true,
    });

    $select.on("change", function () {
      onChange?.($(this).val());
    });

    return () => {
      $select.off("change");
      $select.select2("destroy");
    };
  }, [placeholder, onChange]);

  React.useEffect(() => {
    $(selectRef.current)
      .val(value ?? "")
      .trigger("change.select2");
  }, [value]);

  return (
    <select ref={selectRef} style={{ width: "100%" }}>
      <option value=""></option>

      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
