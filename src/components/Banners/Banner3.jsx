import React from "react";
import fruitPlate2 from "../../assets/fruit-plate2.png";
const Banner3 = () => {
  return <section className="container">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 items-center max-h-[500px">
      <div className="text-center md:text-left space-y-6 max-w-[400px]">
        <h1 className="font-poppins text-5xl font-bold">BRAND INFO</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore nam eaque atque quam, impedit aut sit quo voluptatem ex fugiat maxime, quas dolor voluptates hic quis culpa nisi, accusamus omnis!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum perspiciatis voluptatem ullam. Quas, expedita voluptates veniam doloremque, est dolorum magnam omnis possimus dolores tempore cumque, voluptatem quos repellat earum facilis!</p>
        <button className="bg-pink-700 text-white px-4 py-2 rounded">Learn More</button>
      </div>
      <div>
        <img src={fruitPlate2} alt="" className="max-w-[400px] h-auto max-h-[450px] rounded-lg" />
      </div>
      
    </div>
  </section>;
};

export default Banner3;
