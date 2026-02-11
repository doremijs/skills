import OnlyOfficeEditor from '@/components/OnlyOffice'
import { useUrlQuery } from '@/hooks/useUrlQuery'

const OfficeEditorPage = () => {
  const { query } = useUrlQuery()
  const { url: fileUrl, key: documentKey, title, type: fileType = 'docx', readOnly } = query

  if (!fileUrl || !documentKey) {
    return <div>缺少必要参数</div>
  }

  return (
    <div className="h-screen">
      <OnlyOfficeEditor
        fileType={fileType}
        documentKey={documentKey || fileUrl}
        documentUrl={decodeURIComponent(fileUrl)}
        documentTitle={title}
        readOnly={readOnly === '1'}
      />
    </div>
  )
}

export default OfficeEditorPage
