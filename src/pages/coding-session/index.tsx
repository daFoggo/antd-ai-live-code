import { PageContainer } from '@ant-design/pro-components';
import { Space, Splitter } from 'antd';
import { ActionToolbar } from './components/action-toolbar';
import ExerciseInfo from './components/exercise-info';
import { ExerciseList } from './components/exercise-list';
import Utilities from './components/utilities';
import { SAMPLE_EXERCISES } from './utils/data';

const CodingSession = () => {
  return (
    <PageContainer header={{ title: '' }}>
      <Space
        direction="vertical"
        style={{ width: '100%', height: '100%' }}
        size="large"
      >
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <ExerciseList />
          <ActionToolbar />
          <Utilities />
        </Space>
        <Splitter>
          <Splitter.Panel
            collapsible={{
              start: true,
              end: true,
              showCollapsibleIcon: 'auto',
            }}
            style={{height: '100%'}}
            min="25%"
          >
            <ExerciseInfo exerciseData={SAMPLE_EXERCISES[0]} />
          </Splitter.Panel>
          <Splitter.Panel
            collapsible={{
              start: true,
              end: true,
              showCollapsibleIcon: 'auto',
            }}
            min="25%"
          >
            b
          </Splitter.Panel>
        </Splitter>
      </Space>
    </PageContainer>
  );
};

export default CodingSession;
