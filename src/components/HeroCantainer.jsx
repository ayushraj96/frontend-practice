const HeroCantainer = () => {
  return (
    <div className=" flex bg-[#FAEBD7]">
      <div>
        <h2 className="text-[55px] mt-48 mx-48  text-black w-[480px] text-center -translate-x-22 -translate-y-15">
          Become a better frontend devloper.
        </h2>
        <p className="mt-4.5 mx-48 text-[18px] -translate-x-22 -translate-y-15">
          Take your frontend skills to the next level by recreating
          <span className="font-bold"> real websites</span> from{" "}
          <span className="font-bold">real companies.</span>
        </p>
        <p className="text-[18px] mt-4.5 mx-48 -translate-x-22 -translate-y-15">
          The perfect type of practice for developers of all skill levels. Are
          you up for the challenge?
        </p>
        <div className="flex gap-4 mt-3 mx-48 ">
          <a
            href="#"
            className="px-8 py-2  text-black rounded text-center border border-black font-bold transition dutration-300 hover:bg-black hover:text-white"
          >
            View Project
          </a>

          <a
            href="#"
            className="px-4 py-2 border border-black text-black rounded text-center font-bold transition duration-300 hover:bg-black hover:text-white "
          >
            Lern More
          </a>
        </div>
      </div>
      <div className="mt-48 -translate-x-48 -translate-y-22">
        <img src="/images/phot.png" alt="photo" />
      </div>
    </div>
  );
};

export default HeroCantainer;
