import { useEffect } from "react";

const SITE_NAME = "Alexandre B.";

export default function useDocumentTitle(title) {
  useEffect(() => {
    if (title) document.title = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
  }, [title]);
}
