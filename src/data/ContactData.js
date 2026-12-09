import { MdLocationOn, MdEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export const contactInfo = {
  title: "Get In Touch",
  description: "These are the phrases we stay via way of means of in the whole lot we do. Each brand we build, and we create.",
  details: [
    {
      id: 1,
      icon: MdLocationOn,
      title: "Location",
      content: "FOAM295 Compass Building, Al Shohada Road, Al Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
    },
    {
      id: 2,
      icon: FiPhone,
      title: "Call Now",
      content: "+971 55 824 1888",
    },
    {
      id: 3,
      icon: MdEmail,
      title: "Email Us",
      content: "info@nexttech.com",
    },
  ],
  socials: [
    { id: 1, name: "Facebook", icon: FaFacebookF, link: "https://web.facebook.com/profile.php?id=61595294197455" },
    { id: 2, name: "X (Twitter)", icon: FaTwitter, link: "https://x.com/nexttech22" },
    { id: 3, name: "Instagram", icon: FaInstagram, link: "https://www.instagram.com/nexttech435/" },
  ],
  // mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15762.671151608!2d38.775336!3d9.002447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b850020000001%3A0x671391629863a890!2sBole%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set", // Replace with your actual embed URL
  mapUrl: "https://maps.google.com/maps?q=FOAM295%20Compass%20Building%2C%20Al%20Shohada%20Road%2C%20Al%20Hamra%20Industrial%20Zone-FZ%2C%20Ras%20Al%20Khaimah%2C%20United%20Arab%20Emirates&t=&z=15&ie=UTF8&iwloc=&output=embed",
}; 
