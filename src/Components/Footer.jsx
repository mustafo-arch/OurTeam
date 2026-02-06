import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import AdbIcon from "@mui/icons-material/Adb";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="relative bg-[#0b0b0f] text-gray-400 py-5">
      <div className="absolute top-0 left-0 w-full h-0.5 border-t border-blue-600 shadow-[0px_0px_4px_blue]" />

      <div className="max-w-7xl mx-auto px-10 py-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-3xl items-center flex font-bold text-white">
            <AdbIcon
              sx={{
                display: { xs: "none", md: "flex" },
                color: "#227fcb",
                fontSize: "40px",
              }}
            />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/home"
              sx={{
                mr: 0,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                color: "inherit",
                textDecoration: "none",
                fontSize: "28px",
              }}
            >
              Our<span className="text-indigo-700">Team</span>
            </Typography>
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            We build modern web solutions with clean UI, strong logic and
            futuristic design.
          </p>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 grid text-sm">
            <Link className="hover:text-blue-400 cursor-pointer">Home</Link>
            <Link className="hover:text-blue-400 cursor-pointer">About</Link>
            <Link className="hover:text-blue-400 cursor-pointer">Contact</Link>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>UI / UX Design</li>
            <li>API Integration</li>
            <li>Admin Dashboards</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Connect</h3>
          <div className="flex gap-4">
            <a className="hover:text-blue-500 cursor-pointer">
              <Github />
            </a>
            <a className="hover:text-blue-500 cursor-pointer">
              <Instagram />
            </a>
            <a className="hover:text-blue-500 cursor-pointer">
              <Linkedin />
            </a>
            <a className="hover:text-blue-500 cursor-pointer">
              <Mail />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-600/20 text-center py-4 text-sm">
        © {new Date().getFullYear()} Mustafo • OurTeam. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
