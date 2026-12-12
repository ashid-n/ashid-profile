import { configs } from "shared/content/Content";

export const open = (link: string) => window.open(link, "_blank");

export const onResumeOpen = () => {
    const link = document.createElement("a");
    link.href = configs.common.resume;
    link.download = "Ashid_N_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const onMailTo = () => {
    open("mailto:" + configs.common.email);
};
