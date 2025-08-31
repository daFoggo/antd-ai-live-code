import { BookOutlined, HistoryOutlined, ReadOutlined } from '@ant-design/icons';
import { Card } from 'antd';
import { type ReactNode, useState } from 'react';
import { MarkdownKatexRenderer } from '@/components/common/markdown-katex-renderer';
import type { IExercise } from '../utils/types';

interface IExerciseInfoProps {
  exerciseData: IExercise;
}

const ExerciseInfo = ({ exerciseData }: IExerciseInfoProps) => {
  const [activeTabKey, setActiveTabKey] = useState<string>('description');

  const tabList = [
    {
      key: 'description',
      label: 'Mô tả',
      icon: <ReadOutlined />,
    },
    {
      key: 'instructions',
      label: 'Hướng dẫn',
      icon: <BookOutlined />,
    },
    {
      key: 'history',
      label: 'Lịch sử nộp',
      icon: <HistoryOutlined />,
    },
  ];

  const contentList: Record<string, ReactNode> = {
    description: <DescriptionTab description={exerciseData.description} />,
    instructions: (
      <InstructionsTab
        instructions={exerciseData.guidelines || 'Chưa có hướng dẫn cụ thể.'}
      />
    ),
    history: <HistoryTab />,
  };

  function handleOnTabChange(key: string) {
    setActiveTabKey(key);
  }

  return (
    <Card
      style={{ width: '100%' }}
      tabList={tabList}
      activeTabKey={activeTabKey}
      onTabChange={handleOnTabChange}
      tabProps={{
        size: 'middle',
      }}
    >
      {contentList[activeTabKey]}
    </Card>
  );
};

export default ExerciseInfo;

const DescriptionTab = ({ description }: { description: string }) => {
  return <MarkdownKatexRenderer content={description} />;
};

const InstructionsTab = ({ instructions }: { instructions: string }) => {
  return <MarkdownKatexRenderer content={instructions} />;
};

const HistoryTab = () => {
  return <div>Nah chat</div>;
};
