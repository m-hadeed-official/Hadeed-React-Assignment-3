import Card from "./Card";
import "./CardList.css";

export default function CardList() {
  return (
    <section>
      <section className="card-container">
        <Card
          img="src/assets/cardImg1.jpg"
          title="Wireless Headphones"
          description="Experience high-quality sound with noise cancellation and long battery life. Perfect for music, calls, and daily use."
        />
        <Card
          img="src/assets/cardImg2.jpg"
          title="Smart Fitness Watch"
          description="Track your workouts, heart rate, and daily activity with a stylish smartwatch designed to keep you connected and healthy."
        />
        <Card
          img="src/assets/cardImg3.jpg"
          title="Portable Bluetooth Speaker"
          description="Enjoy powerful sound anywhere with this compact speaker. It’s waterproof, durable, and ideal for travel or outdoor adventures."
        />
      </section>
    </section>
  );
}
