"use client";
import { isImage } from "./api";
import { Brands, Contact } from "./types";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useToast } from "@/components/ui/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type ContactItemProps = {
    contact: Contact;
    brand?: Brands[string];
};

export default function ContactItem(props: ContactItemProps) {
    const icon = isImage(props.contact.icon) ? (
        <Image
            src={props.contact.icon}
            alt="" // the tile has a label
            width={48}
            height={48}
            className="mx-auto invert" // invert for dark mode
            loading="lazy"
        />
    ) : props.brand ? (
        <FontAwesomeIcon icon={props.brand} size="3x" />
    ) : (
        <span className="text-sm">{props.contact.platform}</span>
    );
    // The tile only shows an icon, so this is the text search engines and screen readers get.
    const label = `${props.contact.platform}: ${props.contact.username}`;
    const { toast } = useToast();
    const copyUsername = () => {
        // Click handlers only run in the browser, so window.navigator is always there.
        void window.navigator.clipboard.writeText(props.contact.username);
        toast({
            title: "Username copied to clipboard!",
        });
    };
    const classes =
        "cursor-pointer border-[1px] border-gray-400 rounded-2xl w-24 h-24 aspect-square flex justify-center items-center hover:bg-white/10";
    const body =
        props.contact.link.length > 0 ? (
            <a target="_blank" href={props.contact.link} rel="noopener noreferrer" aria-label={label} className={classes}>
                {icon}
            </a>
        ) : (
            <button type="button" aria-label={`Copy ${label}`} onClick={copyUsername} className={classes}>
                {icon}
            </button>
        );
    return (
        <TooltipProvider delayDuration={100}>
            <Tooltip>
                <TooltipTrigger asChild>{body}</TooltipTrigger>
                <TooltipContent>
                    <div className="flex flex-col h-24 w-24">
                        <p className="text-center text-lg">{props.contact.platform}</p>
                        <p className="text-center text-gray-500">{props.contact.username}</p>
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
