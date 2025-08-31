import { GroupOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Button, Drawer, Space, Tooltip } from "antd";
import { useState } from "react";

export const ExerciseList = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const showLoading = () => {
    setOpen(true);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <Space>
        <Button
          variant="outlined"
          onClick={showLoading}
          icon={<GroupOutlined />}
        >
          Danh sách bài tập
        </Button>
        <Tooltip title="Bài trước đó">
          <Button icon={<LeftOutlined />} />
        </Tooltip>
        <Tooltip title="Bài tiếp theo">
          <Button icon={<RightOutlined />} />
        </Tooltip>
      </Space>
      <Drawer
        closable={false}
        destroyOnHidden
        title={<p>Danh sách bài tập</p>}
        placement="left"
        open={open}
        loading={loading}
        onClose={() => setOpen(false)}
      >
        <Button
          type="primary"
          style={{ marginBottom: 16 }}
          onClick={showLoading}
        >
          Reload
        </Button>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Drawer>
    </>
  );
};
