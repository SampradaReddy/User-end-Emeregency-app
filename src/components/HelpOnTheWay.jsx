const HelpOnTheWay = () => {
  return (
    <div className="flex flex-col h-full bg-[#E53935] items-center justify-center gap-6 p-8 cursor-none select-none">
      
      <div className="border-4 border-white/30 p-6">
        <p className="ibm-plex text-lg font-bold tracking-widest uppercase text-white/70 text-center">
          Emergency Reported
        </p>
      </div>

      <h1 className="cabinet-grotesk text-6xl font-black tracking-tight leading-none uppercase text-white text-center">
        Help Is On The Way
      </h1>

      <p className="ibm-plex text-base text-white/70 text-center tracking-wide">
        Stay calm. You are not alone.
      </p>

    </div>
  );
};

export default HelpOnTheWay;