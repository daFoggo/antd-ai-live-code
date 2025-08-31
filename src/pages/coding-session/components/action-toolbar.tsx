import { BugOutlined, CodeOutlined, UploadOutlined } from "@ant-design/icons";
import { Button, Space, Tooltip } from "antd";

export const ActionToolbar = () => {
  return (
    <Space.Compact block>
      <Tooltip title="Chạy debug">
        <Button icon={<BugOutlined />} />
      </Tooltip>
      <Tooltip title="Chạy code">
        <Button icon={<CodeOutlined />} />
      </Tooltip>
      <Tooltip title="Nộp bài">
        <Button type="primary" icon={<UploadOutlined />}>Nộp bài</Button>
      </Tooltip>
    </Space.Compact>
  );
};
