import { DocumentEditor } from '@onlyoffice/document-editor-react'
import { ONLY_OFFICE_URL } from '@/lib'
import { getAccessToken } from '@/store/token'
import { useAuth } from '@/store/useAuth'

interface OnlyOfficeEditorProps {
  documentKey: string
  readOnly?: boolean
  fileType?: string
  documentUrl: string
  documentTitle?: string
  token?: string
}

function getFileTypeByUrl(url: string): string {
  const ext = url.split('.').pop()
  return ext || 'docx'
}

const OnlyOfficeEditor: React.FC<OnlyOfficeEditorProps> = ({
  documentKey,
  readOnly = false,
  documentUrl,
  fileType,
  documentTitle,
  token = 'MYSECRET'
}) => {
  const user = useAuth(state => state.user)
  // const height = window.innerHeight

  return (
    <DocumentEditor
      // ref={editorRef}
      id="docxEditor"
      // documentServerUrl={config.onlyOfficeServerUrl as string}
      documentServerUrl={ONLY_OFFICE_URL}
      // documentServerUrl='https://notary-onlyoffice.aihualing.com'
      config={{
        document: {
          fileType: fileType || getFileTypeByUrl(documentUrl), // 你的文件类型，例如 'docx', 'xlsx', 'pptx' 等
          key: documentKey, // 一个唯一的文件键，确保每个文档都有唯一标识符，默认使用minio地址的fileName
          // key: documentKey ?? getDocumentKey(documentUrl), // 一个唯一的文件键，确保每个文档都有唯一标识符，默认使用minio地址的fileName
          title: documentTitle ?? '', // 文档标题
          url: documentUrl // 文档的下载URL
        },
        editorConfig: {
          lang: 'zh-CN',
          callbackUrl: `${import.meta.env.VITE_BACKEND_URL}/api/v1/assistant/officeCallback?auth-token=${getAccessToken()}`, // 编辑完成后的回调URL
          mode: readOnly ? 'view' : 'edit',
          user: {
            id: user?.id?.toString(), // 用户ID
            // id: documentUrl,
            name: user?.username // 用户名称
          },
          customization: {
            forcesave: true
          }
        },
        // height: `${height}px`,
        width: '100%'
        // token: "123"
      }}
      // events_onDocumentReady={e => {
      //   console.log('onDocumentReady', e)
      // }}
      // events_onDocumentStateChange={console.log}
    />
  )
}

export default OnlyOfficeEditor
