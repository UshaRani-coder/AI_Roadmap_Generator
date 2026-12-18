
import {
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdSms, MdShare } from "react-icons/md";

export function getSharePlatforms({ title, url }) {
  const encodedURL = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || "My Roadmap");

  return [
    ...(typeof navigator !== "undefined" && navigator.share
      ? [
          {
            name: "Device Share",
            icon: <MdShare />,
            action: async () => {
              try {
                await navigator.share({
                  title: title || "My Roadmap",
                  text: "Check out my roadmap on RoadmapAI!",
                  url,
                });
              } catch (error) {
                if (error?.name !== "AbortError") {
                  console.error("Device sharing failed:", error);
                }
              }
            },
          },
        ]
      : []),
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      url: `https://api.whatsapp.com/send?text=${encodedTitle}%20-%20${encodedURL}`,
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedURL}`,
    },
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedURL}`,
    },
    {
      name: "X",
      icon: <FaXTwitter />,
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}%20${encodedURL}`,
    },
    {
      name: "Telegram",
      icon: <FaTelegramPlane />,
      url: `https://t.me/share/url?url=${encodedURL}&text=${encodedTitle}`,
    },
    {
      name: "Email",
      icon: <MdEmail />,
      url: `mailto:?subject=${encodedTitle}&body=Check out my roadmap on RoadmapAI:%0A${encodedURL}`,
      openInNewTab: false,
    },
    {
      name: "SMS",
      icon: <MdSms />,
      url: `sms:?body=${encodedTitle}%20-%20${encodedURL}`,
      openInNewTab: false,
    },
  ];
}
