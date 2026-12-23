import { FaFacebook, FaXTwitter, FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa6";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/newtechsteelsgzb", icon: FaFacebook, color: "#1877F2" },
  { label: "X (Twitter)", href: "https://x.com/infonewtec34282", icon: FaXTwitter, color: "#000000" },
  { label: "YouTube", href: "https://www.youtube.com/@newtechsteels/featured", icon: FaYoutube, color: "#FF0000" },
  { label: "Instagram", href: "https://www.instagram.com/newtech.steels/", icon: FaInstagram, color: "radial-gradient(circle at 30% 105%, #ffdc80, #f77737 25%, #e1306c 50%, #833ab4 80%, #405de6)" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/newtech-steels-860bab285", icon: FaLinkedin, color: "#0A66C2" },
];

export default function SocialLinks({ boxed = false }: { boxed?: boolean }) {
  return (
    <div className={boxed ? "flex flex-wrap gap-3" : "flex items-center gap-3"}>
      {socialLinks.map(({ label, href, icon: Icon, color }) => {
        const instagram = Icon === FaInstagram;
        return (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
            className={`inline-flex items-center justify-center transition-opacity hover:opacity-80 ${boxed ? "size-10 rounded-md" : "size-6 rounded-full"}`}
            style={boxed || instagram ? { background: color, color: "white" } : { background: "white", color }}>
            <Icon size={boxed ? 22 : 16} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
