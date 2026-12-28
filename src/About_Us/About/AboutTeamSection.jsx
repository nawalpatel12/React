export default function AboutTeamSection() {
  const members = [
    {
      name: "Deepak Sah",
      role: "Founder & CEO",
      image: "/deepaksir.webp",
    },
    {
      name: "Sachin Sah",
      role: "Founder & CTO",
      image: "/sachinsir.webp",
    },
    {
      name: "Arjun Sah",
      role: "Founder & COO",
      image: "/arjunsir.webp",
    },
  ];

  return (
    <section className="bg-[#dceefa] px-6 py-10">
      <div className="p-5 text-center">
        <h3 className="text-3xl font-semibold text-slate-900">
          Our <span className="text-3xl text-[#44a5db]">Team</span>
        </h3>
        <div className="mt-20 mx-auto grid max-w-5xl grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
          {members.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="mx-auto h-65 w-70 max-w-70 overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-fill transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-7 text-xl font-bold text-slate-900">
                {member.name}
              </h3>

              <p className=" text-base text-slate-700">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
