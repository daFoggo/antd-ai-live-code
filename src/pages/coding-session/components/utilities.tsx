import {
  ClockCircleOutlined,
  FormOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Button, Space, Tooltip } from "antd";

const Utilities = () => {
  return (
    <Space>
      <Space.Compact block>
        <Tooltip title="Ghi chú">
          <Button icon={<FormOutlined />} />
        </Tooltip>
        <Tooltip title="Bấm giờ">
          <Button icon={<ClockCircleOutlined />} />
        </Tooltip>
      </Space.Compact>
      <Tooltip title="Cài đặt">
        <Button icon={<SettingOutlined />} />
      </Tooltip>
    </Space>
  );
};

export default Utilities;
