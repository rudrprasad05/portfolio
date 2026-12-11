"use client";

import {
  CheckCheck,
  Clipboard,
  Mail,
  MapPin,
  SquareArrowOutUpRight,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";

import { toast } from "sonner";
import type { ProfileSettings, SocialLink } from "@/types/content";
import FullWidthContainer from "../global/FullWidthContainer";

export default function Header({
  profile,
  socials,
}: {
  profile: ProfileSettings;
  socials: SocialLink[];
}) {
  return (
    <FullWidthContainer>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-5xl">{profile.heroGreeting}</h1>
        <h1 className="text-2xl md:text-4xl">
          {profile.heroPrefix}{" "}
          <span className="text-muted-foreground">{profile.heroHighlight}</span>{" "}
          {profile.heroSuffix}
        </h1>
      </div>
      {false && <Links profile={profile} socials={socials} />}
    </FullWidthContainer>
  );
}

const Links = ({
  profile,
  socials,
}: {
  profile: ProfileSettings;
  socials: SocialLink[];
}) => {
  const github = socials.find((social) => social.platform === "github");
  const [text, setText] = useState(profile.email || "");
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Email Copied into clipboard");
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  return (
    <div className="mt-6 text-muted-foreground">
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4" />
        <div>{profile.location}</div>
      </div>
      <div className="flex items-center gap-2">
        <FaGithub className="w-4 h-4" />
        <div>{github?.label || "Github"}</div>
        <div>
          {github && (
            <Link target="_blank" href={github.url}>
              <SquareArrowOutUpRight className="cursor-pointer w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Mail className="w-4 h-4" />
        <div>Send me an email</div>
        <div>
          {!copied && <Clipboard onClick={handleCopy} className="w-4 h-4" />}
          {copied && (
            <div className="flex gap-2 items-center text-xs">
              <CheckCheck className="cursor-pointer w-4 h-4" />
              Email has been copied
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
