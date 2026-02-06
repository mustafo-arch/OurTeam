import img1 from "../assets/Mustafo.jpg";
import img2 from "../assets/Azic.png";
import img3 from "../assets/Sardoo.png";
import { Link } from "react-router-dom";

const AboutHero = () => (
  <section className="flex items-center justify-center text-center pt-30">
    <div>
      <h1 className="text-5xl font-semibold mb-6">
        About <span className="text-blue-600 font-light">OurTeam</span>
      </h1>
      <p className="text-gray-400 max-w-3xl mx-auto text-lg">
        Biz zamonaviy texnologiyalar yordamida kuchli, ishonchli va estetik
        web-loyihalar yaratamiz.
      </p>
    </div>
  </section>
);

const AboutMission = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          Bizning missiyamiz — har bir mijoz uchun qulay, tez va xavfsiz raqamli
          mahsulotlar yaratish.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Har bir loyiha — bu sifat, dizayn va funksionallik uyg‘unligi.
        </p>
      </div>
      <div className="bg-[#13131a] rounded-3xl p-10">
        <ul className="space-y-5 text-gray-300">
          <li>🚀 Innovatsiya va kreativlik</li>
          <li>🎯 Natijaga yo‘naltirilgan yondashuv</li>
          <li>🤝 Kuchli jamoa va hamkorlik</li>
          <li>⚡ Tezlik va sifat</li>
        </ul>
      </div>
    </div>
  </section>
);

const AboutStats = () => (
  <section className="py-24 bg-[#13131a]">
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
      <div>
        <h3 className="text-4xl font-bold text-blue-500">80+</h3>
        <p className="text-gray-400 mt-2">Completed Projects</p>
      </div>
      <div>
        <h3 className="text-4xl font-bold text-blue-500">3+</h3>
        <p className="text-gray-400 mt-2">Years Experience</p>
      </div>
      <div>
        <h3 className="text-4xl font-bold text-blue-500">100%</h3>
        <p className="text-gray-400 mt-2">Client Satisfaction</p>
      </div>
      <div>
        <h3 className="text-4xl font-bold text-blue-500">24/7</h3>
        <p className="text-gray-400 mt-2">Support</p>
      </div>
    </div>
  </section>
);

const team = [
  { img: img1, name: "Mustafo", role: "Frontend Developer" },
  { img: img2, name: "Azic", role: "UI/UX Designer" },
  { img: img3, name: "Sardoo", role: "Backend Developer" },
];

const AboutTeam = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-14">Our Team</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        {team.map((m, i) => (
          <div
            key={i}
            className="bg-[#13131a] cursor-pointer rounded-3xl p-8 text-center hover:-translate-y-2 transition"
          >
            <img src={m.img} className="w-20 m-auto h-20 rounded-full" alt="" />
            <h3 className="text-xl font-semibold mt-10">{m.name}</h3>
            <p className="text-blue-400 text-sm">{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AboutCTA = () => (
  <section className="py-14 bg-[#227fcb]/60 text-center px-3">
    <h2 className="text-4xl font-bold mb-6">
      Biz bilan ishlashga tayyormisiz?
    </h2>
    <p className="max-w-2xl mx-auto mb-8">
      G'oyangizni professional jamoa bilan birga hayotga tatbiq eting.
    </p>
    <Link to={"/contact"}>
      <button className="bg-black cursor-pointer text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
        Contact Us
      </button>
    </Link>
  </section>
);

const AboutPage = () => {
  return (
    <main className="bg-[#0b0b0f] text-white">
      <AboutHero />
      <AboutMission />
      <AboutStats />
      <AboutTeam />
      <AboutCTA />
    </main>
  );
};

export default AboutPage;
