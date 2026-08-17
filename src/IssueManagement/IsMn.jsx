import { use, useState } from "react";

import Toggle_btns from "../Toggle_btns/Toggle_btns";
import CountBox from "../CountBox/CountBox";
import Container from "../Container";
import Card from "../Card/Card";

const IsMn = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);
  console.log(filteredData);
  return (
    <>
      {/* Count Box */}
      <CountBox data={data} />

      {/* Toggle Buttons */}
      <Toggle_btns
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      />

      {/* Issue Cards */}
      <Container>
        {filteredData.length == 0 ? (
          <h2 className="font-bold text-xl text-purple-500 text-center mb-9">Empty</h2>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {filteredData.map((issue, index) => (
              <Card
                key={index}
                issue={issue}
                data={data}
                setData={setData}
              ></Card>
            ))}
          </div>
        )}
      </Container>
    </>
  );
};

export default IsMn;
