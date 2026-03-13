import Card from "./Card";
import "./CardList.css";

import cardImage1 from "../assets/cardImg1.jpg";
import cardImage2 from "../assets/cardImg2.jpg";
import cardImage3 from "../assets/cardImg3.jpg";

export default function CardList() {
  return (
    <section>
      <section className="card-container">
        <Card
          img={cardImage1}
          title="Wireless Headphones"
          description="Experience high-quality sound with noise cancellation and long battery life. Perfect for music, calls, and daily use."
        />
        <Card
          img={cardImage2}
          title="Smart Fitness Watch"
          description="Track your workouts, heart rate, and daily activity with a stylish smartwatch designed to keep you connected and healthy."
        />
        <Card
          img={cardImage3}
          title="Portable Bluetooth Speaker"
          description="Enjoy powerful sound anywhere with this compact speaker. It’s waterproof, durable, and ideal for travel or outdoor adventures."
        />
      </section>
    </section>
  );
}
