import { useDisclosure } from '@/hooks'
import { useAuth } from '@/store'
import { LockOutlined, LogoutOutlined } from '@ant-design/icons'
import { useRequest } from 'ahooks'
import { Dropdown, Form, Input, Modal } from 'antd'

interface UserMenuDropdownProps {
  children?: React.ReactNode
}

const UserMenuDropdown = ({ children }: UserMenuDropdownProps) => {
  const { updateMyPassword, logout } = useAuth()
  const [form] = Form.useForm()
  const [opened, { open, close }] = useDisclosure()
  const resetPwdRequest = useRequest(
    async () => {
      if (await form.validateFields()) {
        updateMyPassword(form.getFieldValue('oldPassword'), form.getFieldValue('newPassword'))
      }
    },
    { manual: true }
  )

  return (
    <>
      <Dropdown
        menu={{
          items: [
            {
              key: 'changePwd',
              icon: <LockOutlined />,
              label: '修改密码',
              onClick: open
            },
            // {
            //   key: 'profile',
            //   icon: <UserOutlined />,
            //   label: '个人中心',
            //   onClick: () => navigate(Path.Profile)
            // },
            {
              key: 'logout',
              icon: <LogoutOutlined />,
              label: '退出登录',
              onClick: () => logout()
            }
          ]
        }}
      >
        {children}
      </Dropdown>

      <Modal
        title="修改密码"
        open={opened}
        onCancel={close}
        onOk={resetPwdRequest.run}
        okButtonProps={{ loading: resetPwdRequest.loading }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="oldPassword"
            label="旧密码"
            rules={[{ required: true, message: '请输入旧密码!' }]}
          >
            <Input.Password maxLength={20} placeholder="请输入旧密码" />
          </Form.Item>
          <Form.Item
            name="newPassword"
            label="新密码"
            rules={[
              { required: true, message: '请输入新密码!' },
              {
                pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/,
                message: '密码中必须包含大小写字母和特殊字符，密码不能小于8位'
              }
            ]}
          >
            <Input.Password maxLength={20} placeholder="请输入新密码" />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="确认新密码"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: '请确认新密码!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error('两次密码输入不一致'))
                }
              })
            ]}
          >
            <Input.Password maxLength={20} placeholder="请确认新密码" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default UserMenuDropdown
