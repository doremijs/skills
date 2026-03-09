import { useTheme } from '@/hooks/theme'
import { Editor } from '@tinymce/tinymce-react'
import { useRef, useState } from 'react'

type ITinyEditorProps = {
  height?: string
  value?: string
  onChange?: (value: string) => void
}

const TinyEditor = (props: ITinyEditorProps) => {
  const theme = useTheme()
  const { value, onChange } = props
  const editorRef = useRef<Editor>()

  const [initialValue] = useState<string>(value ?? '')

  return (
    <Editor
      onInit={(_evt, editor) => {
        // @ts-ignore
        editorRef.current = editor
      }}
      initialValue={initialValue}
      tinymceScriptSrc="/tinymce/tinymce.min.js"
      init={{
        height: props.height,
        // height: 'calc(100% - 20px)',
        menubar: false,
        statusbar: false,
        placeholder: '请输入内容',
        language: 'zh_CN',
        toolbar_sticky: true,
        skin: theme === 'dark' ? 'oxide-dark' : 'oxide',
        content_css: theme === 'dark' ? 'dark' : 'light',
        font_family_formats: '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;' +
        '苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;' +
        '宋体=SimSun,serif;' +
        '仿宋=FangSong,serif;' +
        '黑体=SimHei,sans-serif;' +
        'Arial=arial,helvetica,sans-serif;' +
        'Arial Black=arial black,avant garde;',
        font_size_formats: '11px 12px 14px 16px 18px 24px 36px 48px',
        plugins: [
          'quickbars',
          'preview',
          'autolink',
          'directionality',
          'fullscreen',
          'image',
          'link',
          'code',
          'table',
          'charmap',
          'pagebreak',
          'nonbreaking',
          'anchor',
          'lists',
          'wordcount',
          'help',
          'emoticons',
          'autosave',
        ],
        toolbar: [
          // 'code | undo redo | ' +
          'undo redo code ' +
          'blocks fontfamily fontsize ' +
          'forecolor backcolor bold italic underline strikethrough subscript superscript removeformat link',
          'align lineheight bullist numlist blockquote ' +
          'table image charmap emoticons pagebreak | preview fullscreen',
        ],
        content_style: 'body { font-family:微软雅黑; font-size:14px; }',
      }}
      onEditorChange={content => {
        onChange?.(content)
      }}
    />
  )
}

export default TinyEditor
