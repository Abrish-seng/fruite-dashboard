import React from "react";
import fruit from "../../utility/Banner";

const Banner = () => {
  return (
    <section className="container">
      <div>
        <h1>Our Menus</h1>
        <ul className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          {fruit.map((item) => (
            <li key={item.id} className="flex items-center gap-4 rounded-e-lg  bg-white p-4 shadow-md ">
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "50px", marginTop: "-10px" }}
              />
              <div>
                <h2 className="font-bold ">{item.title}</h2>
                <p>{item.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Banner;
