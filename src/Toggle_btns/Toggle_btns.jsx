import Container from "../Container";
const Toggle_btns = ({ toggleStatus, setToggleStatus }) => {
  const btns = ["All", "Pending", "Submitted", "Reviewed"];
  return (
    <Container>
      <div className="text-right mb-12.5">
        {btns.map((btn, index) => {
          return (
            <button
              key={index}
              className={` ${index == 0 && "rounded-l-lg"} ${index == btns.length-1 && "rounded-r-lg"} toggle-button  ${
                toggleStatus == btn && "bg-purple-500! text-white!"
              }`}
              onClick={() => setToggleStatus(btn)}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </Container>
  );
};

export default Toggle_btns;
