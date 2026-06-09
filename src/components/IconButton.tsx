import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type IconButtonProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
    icon: React.ReactNode;
    label: string;
    onClick?: () => (void);
};

export const IconButton = ({ icon, label, className, type = "button", ...props }: IconButtonProps) => {
    return (
        <Button type={type} aria-label={label} className={cn("text-[#6b0808]", className)} {...props} onClick={props.onClick}>
            {icon}
        </Button>
    );
};