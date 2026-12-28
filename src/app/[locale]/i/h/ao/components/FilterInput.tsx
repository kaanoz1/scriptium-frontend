import React from "react";
import ArabicInput from "@/components/ArabicInput";

type Props = {
  value: string;
  onChange: (value: string) => void;
  label: string;
};

const FilterInput: React.FC<Props> = ({ value, onChange, label }) => (
  <ArabicInput value={value} onChange={onChange} placeholder={label} />
);

export default FilterInput;
