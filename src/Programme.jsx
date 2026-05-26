const Programme = (props) => {
  return (
    <article>
      <div className="programme-part-1">
        <p className="time">{props.time}</p>
        <img src={props.image} />
      </div>
      <div className="programme-part-2">
        <h2> {props.title}</h2>
        <p className="type">{props.type}</p>
        <div>
          <p className="duration">{props.duration}</p>
          <p className="direct">{props.direct}</p>
        </div>
      </div>
    </article>
  );
};

export default Programme;
