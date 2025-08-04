import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function HomePage() {
  return (
    <MainLayout>
      <div className="bg-light p-5 mt-4 rounded-3">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus rerum
          voluptatum corrupti, aut voluptates pariatur deserunt illo veniam
          voluptatem at facilis dolorem nisi nemo tempore quae vel? Consectetur,
          error nemo.
        </p>
        <p>if you have an issue, call 443-444-xxxx anytimes</p>
        <Link to="/pos" className="btn btn-primary">
          Click here to sell products
        </Link>
      </div>
    </MainLayout>
  );
}

export default HomePage;
