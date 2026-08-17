import Container from "../Container";
const CountBox = ({data}) => {
  const pendingData = data.filter((element)=> element.status== "Pending");
  const submittedData = data.filter((element)=> element.status== "Submitted");
  const reviewedData = data.filter((element)=> element.status== "Reviewed");
  console.log({pendingData, submittedData, reviewedData})
  return (
    <>
     <Container>
        <div className="grid grid-cols-3 gap-6 my-14">
          <div className="rounded-md p-7 text-white bg-gray-600 h-64 flex flex-col items-center justify-center">
            <h2 className="font-bold lg:text-4xl">Pending</h2>
            <p className="font-semibold lg:text-3xl">{pendingData.length}</p>
          </div>

          <div className="rounded-md p-7 text-white bg-amber-300 h-64 flex flex-col items-center justify-center">
            <h2 className="font-bold lg:text-4xl">Submitted</h2>
            <p className="font-semibold lg:text-3xl">{submittedData.length}</p>
          </div>

          <div className="rounded-md p-7 text-white bg-sky-300 h-64 flex flex-col items-center justify-center">
            <h2 className="font-bold lg:text-4xl ">Reviewed</h2>
            <p className="font-semibold lg:text-3xl">{reviewedData.length}</p>
          </div>
        </div>
      </Container> 
    </>
  );
};

export default CountBox;