import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function EditorialText({ children }: { children: string }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
    table: ({ children }) => <div className="editorial-table"><table>{children}</table></div>,
  }}>{children}</ReactMarkdown>;
}