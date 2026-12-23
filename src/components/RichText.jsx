import { Link } from "react-router-dom";
import { richParts } from "../lib/rich-text";

export default function RichText({ text }) {
  return richParts(text).map((part, index) =>
    part.type === "link" ? (
      <Link key={`${part.href}-${index}`} to={part.href}>
        {part.value}
      </Link>
    ) : (
      part.value
    ),
  );
}
