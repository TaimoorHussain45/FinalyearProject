import ModelCard from "./ModelCard";

const Models = () => {
  const ModelData = [
    {
      title: "Casual",
      Image: "./Images/Casual.png",
      className:
        " bg-white dark:bg-gray-800 mb-10 rounded-[20px] md:basis-xs  basis-xs h-[189px] mx-4",
      imgClassName: "rounded-br-2xl rounded-tr-2xl w-96 h-48",
    },
    {
      title: "Formal",
      Image: "./Images/Formal.png",
      className:
        " bg-white dark:bg-gray-800 mb-10 rounded-[20px] md:basis-xl basis-sm  h-[189px] mx-4 ",
      imgClassName: "rounded-br-2xl rounded-tr-2xl  w-96 h-48",
    },
    {
      title: "Party",
      Image: "./Images/Party.png",
      className:
        " bg-white dark:bg-gray-800 mb-10 rounded-[20px] md:basis-xl basis-sm  h-[189px] mx-4 ",
      imgClassName: "rounded-br-2xl rounded-tr-2xl  w-96 h-48",
    },
    {
      title: "Gym",
      Image: "./Images/Gym.png",
      className:
        " bg-white dark:bg-gray-800 mb-10 rounded-[20px] md:basis-xs  basis-xs h-[189px] mx-4",
      imgClassName: "rounded-br-2xl rounded-tr-2xl  w-96 h-48",
    },
  ];
  return (
    <div className="mt-15 bg-white dark:bg-gray-900">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-[40px] md:m-15 m-7 w-[85%] ">
        <div className="py-16">
          <h1 className="font-bold text-4xl sm:text-5xl text-center text-gray-900 dark:text-gray-100">
            BROWSE BY DRESS STYLE
          </h1>
        </div>
        <div className=" grid place-content-center m-auto w-[90%]">
          <div className="flex justify-around flex-wrap mx-5">
            {ModelData.map((Element, index) => (
              <ModelCard ModelData={Element} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Models;
