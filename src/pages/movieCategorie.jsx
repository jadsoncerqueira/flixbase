import { useParams } from "react-router-dom";
import Movies from "../components/movies";

export default function MovieCategoria() {
  const { tag } = useParams();

  return (
    <div className="fb-page-offset">
      <Movies info={{ tag, quantidade: 20, layout: "grid" }} />
    </div>
  );
}
