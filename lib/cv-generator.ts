import { logCVDownload, logCVPreview } from "./analytics";

const CV_PATH = "/MD_Adilur_Rashid_CV.pdf";
const CV_FILENAME = "MD_Adilur_Rashid_CV.pdf";

export const handlePreviewCV = () => {
  logCVPreview();
  window.open(CV_PATH, "_blank", "noopener,noreferrer");
};

export const handleDownloadCV = () => {
  logCVDownload();

  const link = document.createElement("a");
  link.href = CV_PATH;
  link.download = CV_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
};
