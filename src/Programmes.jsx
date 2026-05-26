import data from "./assets/tv.json";
import Programme from "./Programme";

const Programmes = () => {
  return (
    <section>
      {data.map((element, index) => {
        return (
          <Programme
            title={element.title}
            time={element.time}
            type={element.type}
            image={element.image}
            duration={element.duration}
            {...(element.direct && { direct: "Direct" })}
          />
        );
      })}
    </section>
  );
};
export default Programmes;
