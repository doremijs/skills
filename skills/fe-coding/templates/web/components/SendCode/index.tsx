import { Button } from 'antd'
import { useRef, useState } from 'react'

interface SendCodeProps {
  onSend: () => Promise<boolean>
  className?: string
}

const SendCode = ({ onSend, className }: SendCodeProps) => {
  const [countdown, setCountdown] = useState(0)
  const [loading, setLoading] = useState(false)
  const timer = useRef<number | null>(null)

  const handleSendCode = async () => {
    try {
      setLoading(true)
      const success = await onSend()
      if (success) {
        setCountdown(60)
        timer.current = window.setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              if (timer.current) {
                window.clearInterval(timer.current)
              }
              return 0
            }
          return prev - 1
        })
        }, 1000)
      }
    } catch (error) {
      // 发送失败时不开始倒计时
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      className={className}
      loading={loading}
      disabled={countdown > 0}
      onClick={handleSendCode}
    >
      {countdown > 0 ? `${countdown}秒后重试` : '发送验证码'}
    </Button>
  )
}

export default SendCode

