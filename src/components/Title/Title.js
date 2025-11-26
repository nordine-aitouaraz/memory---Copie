import React from "react";
import "./Title.css";

export default function Title({ title, subtitle }) {
  return (
    <div className="title-block">
      <h1 className="main-title">{title}</h1>
      {subtitle && <p className="sub-title">{subtitle}</p>}
    </div>
  );
}
