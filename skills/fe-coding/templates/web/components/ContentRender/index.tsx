import DOMPurify from 'dompurify';


const ContentRender = ({ content, className }: { className?: string; content: string }) => {
  // 净化 HTML 内容以防止 XSS 攻击
  const sanitizedContent = DOMPurify.sanitize(content);

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  )
}

export default ContentRender
